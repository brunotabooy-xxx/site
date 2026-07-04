import { motion } from 'motion/react';
import { TrendingDown, Users, Share2, Target, Award, SearchX } from 'lucide-react';

const problems = [
  {
    icon: Users,
    title: "Poucos clientes",
    description: "Sua agenda tem buracos e você depende da sorte para fechar o mês no azul."
  },
  {
    icon: TrendingDown,
    title: "Concorrência crescendo",
    description: "Você vê seus concorrentes (com produtos piores) dominando o mercado."
  },
  {
    icon: Share2,
    title: "Redes sociais abandonadas",
    description: "Postar não traz retorno e você não sabe o que fazer para atrair atenção."
  },
  {
    icon: Target,
    title: "Marketing sem resultado",
    description: "Já investiu em anúncios ou agências, mas não viu o dinheiro voltar."
  },
  {
    icon: SearchX,
    title: "Dependência de indicação",
    description: "Se ninguém te indicar hoje, você simplesmente não vende."
  },
  {
    icon: Award,
    title: "Falta de posicionamento",
    description: "Sua marca não transmite o valor real do seu produto ou serviço."
  }
];

export default function Problem() {
  return (
    <section className="py-24 bg-[#080808]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-5xl font-bold text-white mb-6"
          >
            Nós sabemos o que está <span className="italic font-normal text-gold-premium">travando seu negócio</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#E5E5E5]/60 text-lg font-light"
          >
            Você tem um ótimo serviço, mas na hora de vender, os mesmos problemas de sempre aparecem. Se identificou com algum?
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-xl flex flex-col items-start group"
            >
              <div className="text-gold-premium mb-6">
                <problem.icon className="w-8 h-8 opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">{problem.title}</h3>
              <p className="text-[#E5E5E5]/50 text-sm font-light leading-relaxed">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
