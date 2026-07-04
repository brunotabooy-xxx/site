import { motion } from 'motion/react';
import { MousePointerClick, TrendingUp, Smartphone, Video, Camera, Palette, Megaphone, Target } from 'lucide-react';

const solutions = [
  {
    icon: MousePointerClick,
    title: "Gestão de Tráfego Pago",
    description: "Anúncios estratégicos no Google, Facebook e Instagram para atrair pessoas que já querem comprar de você."
  },
  {
    icon: Target,
    title: "Estratégias de Crescimento",
    description: "Criamos um plano claro e executável para escalar seu faturamento de forma previsível."
  },
  {
    icon: Smartphone,
    title: "Gestão de Redes Sociais",
    description: "Transformamos seu perfil em uma vitrine premium que gera desejo e autoridade."
  },
  {
    icon: Palette,
    title: "Branding & Identidade",
    description: "Posicionamento visual e estratégico para sua marca cobrar mais caro e ser a escolha óbvia."
  },
  {
    icon: Video,
    title: "Produção de Vídeos",
    description: "Vídeos comerciais cinematográficos e reels dinâmicos que prendem a atenção e vendem."
  },
  {
    icon: Camera,
    title: "Fotografia Comercial",
    description: "Fotos de alto nível dos seus produtos, espaço e equipe para transmitir profissionalismo."
  },
  {
    icon: Megaphone,
    title: "Marketing Digital Completo",
    description: "Ecossistema 360º unindo tráfego, social media, copy e funil de vendas."
  },
  {
    icon: TrendingUp,
    title: "Captação de Leads",
    description: "Máquinas automatizadas para capturar contatos qualificados 24 horas por dia."
  }
];

export default function Solution() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute -left-[20%] top-[20%] w-[500px] h-[500px] bg-gold-premium/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-5xl font-bold text-white mb-6 leading-tight"
          >
            A solução para colocar sua empresa <span className="italic font-normal text-gold-premium">em outro nível</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#E5E5E5]/60 text-lg font-light"
          >
            Não vendemos apenas serviços. Entregamos um sistema de vendas, posicionamento e crescimento acelerado.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 rounded-xl flex flex-col group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <solution.icon className="w-32 h-32 text-white -mr-8 -mt-8" />
              </div>
              <div className="text-gold-premium mb-4 relative z-10">
                <solution.icon className="w-8 h-8 opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-sm font-bold text-white mb-2 relative z-10">{solution.title}</h3>
              <p className="text-[#E5E5E5]/50 text-xs font-light leading-relaxed relative z-10">{solution.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
