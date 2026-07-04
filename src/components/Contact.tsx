import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <section className="py-24 relative overflow-hidden bg-[#080808]">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-gold-premium/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto glass-panel rounded-3xl p-8 md:p-16">
          <div className="grid lg:grid-cols-2 gap-16">
            
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-display text-3xl md:text-5xl font-bold text-white mb-6 leading-tight"
              >
                Vamos conversar sobre o <span className="italic font-normal text-gold-premium">seu projeto?</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-[#E5E5E5]/60 font-light text-lg mb-8 leading-relaxed"
              >
                Preencha os dados abaixo e nossa equipe entrará em contato rapidamente para entender como podemos ajudar a sua empresa a crescer.
              </motion.p>
              
              <div className="hidden lg:block mt-20">
                <div className="flex items-center gap-4 text-[#E5E5E5]/60">
                  <div className="w-12 h-12 rounded-xl bg-[#1A1A1A] border border-white/5 flex items-center justify-center">
                    <span className="font-display italic text-2xl text-gold-premium">G</span>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest font-bold">Agência Premium</p>
                    <p className="font-light text-white text-sm">Especialistas em Crescimento</p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-[#E5E5E5]/80 font-bold uppercase tracking-widest px-1">Nome</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-premium/50 transition-colors"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-[#E5E5E5]/80 font-bold uppercase tracking-widest px-1">Empresa</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-premium/50 transition-colors"
                      placeholder="Nome da empresa"
                    />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-[#E5E5E5]/80 font-bold uppercase tracking-widest px-1">WhatsApp</label>
                    <input 
                      required
                      type="tel" 
                      className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-premium/50 transition-colors"
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-[#E5E5E5]/80 font-bold uppercase tracking-widest px-1">E-mail</label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-premium/50 transition-colors"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-[#E5E5E5]/80 font-bold uppercase tracking-widest px-1">Mensagem</label>
                  <textarea 
                    required
                    className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-premium/50 transition-colors h-32 resize-none"
                    placeholder="Como podemos te ajudar?"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting || submitted}
                  className="w-full py-4 bg-gold-premium hover:brightness-110 text-black font-bold text-xs uppercase tracking-widest rounded-sm transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-70 mt-4"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : submitted ? (
                    "Mensagem Enviada!"
                  ) : (
                    <>
                      Enviar Mensagem
                      <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
