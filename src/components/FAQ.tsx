import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../utils';

const faqs = [
  {
    question: "Quanto custa o serviço?",
    answer: "Nossos valores dependem do escopo do projeto, dos serviços escolhidos e da sua meta de crescimento. Realizamos um diagnóstico inicial gratuito para entender sua realidade e montar uma proposta personalizada que faça sentido para o seu orçamento."
  },
  {
    question: "Em quanto tempo começo a ver resultados?",
    answer: "Trabalhamos com estratégias de curto, médio e longo prazo. Campanhas de Tráfego Pago costumam gerar leads ou vendas nos primeiros dias ou semanas. Já estratégias de SEO e Branding amadurecem entre 3 a 6 meses. O foco sempre é manter o caixa rodando enquanto construímos sua autoridade."
  },
  {
    question: "Vocês atendem empresas de qual tamanho?",
    answer: "Atendemos pequenas, médias e grandes empresas, além de profissionais liberais e negócios locais. Nossa especialidade é trabalhar com empresas que têm potencial de escala e estão dispostas a investir para crescer."
  },
  {
    question: "Preciso assinar contrato de fidelidade?",
    answer: "Sim, trabalhamos com contratos mínimos para garantir que haja tempo hábil para executar as estratégias, testar públicos, otimizar campanhas e entregar o resultado esperado. O prazo é alinhado durante a apresentação da proposta."
  },
  {
    question: "O que está incluso na Gestão de Redes Sociais?",
    answer: "Dependendo do plano, inclui planejamento estratégico, criação de linha editorial, design das artes, edição de vídeos curtos (Reels/TikTok), redação de legendas, agendamento de posts e análise de métricas."
  },
  {
    question: "Vocês também fazem os vídeos e fotos?",
    answer: "Sim! Contamos com uma equipe de produção audiovisual para realizar fotos corporativas, de produtos e vídeos comerciais que serão utilizados tanto nas redes sociais quanto nos anúncios."
  },
  {
    question: "Como funciona a comunicação com a agência?",
    answer: "Temos um canal exclusivo de atendimento via WhatsApp para o dia a dia e agendamos reuniões periódicas por vídeo para apresentação de resultados, alinhamento de metas e novas ideias."
  },
  {
    question: "Vocês garantem aumento de vendas?",
    answer: "Nós garantimos que aplicaremos as melhores práticas do mercado, testadas e validadadas. O marketing traz o cliente ideal até você com uma oferta atrativa, mas o fechamento final da venda depende do seu comercial/atendimento."
  },
  {
    question: "Qual a diferença de vocês para outras agências?",
    answer: "Muitas agências focam em 'likes' e 'posts bonitos'. Nós focamos no seu faturamento. Somos uma agência de performance e crescimento estratégico. Todas as nossas ações visam lucro, autoridade e previsibilidade."
  },
  {
    question: "Como posso começar?",
    answer: "É simples! Basta preencher o nosso Diagnóstico ou entrar em contato direto pelo WhatsApp. Vamos conversar para entender o seu cenário atual e estruturar o plano ideal para a sua empresa."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#080808]">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-5xl font-bold text-white mb-6 leading-tight"
          >
            Dúvidas <span className="italic font-normal text-gold-premium">Frequentes</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-[#1A1A1A] border border-white/5 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left transition-colors hover:bg-[#222222]"
              >
                <span className={cn(
                  "font-bold text-sm transition-colors",
                  openIndex === index ? "text-gold-premium" : "text-white"
                )}>
                  {faq.question}
                </span>
                <ChevronDown 
                  className={cn(
                    "w-5 h-5 text-white/40 transition-transform duration-300",
                    openIndex === index ? "rotate-180 text-gold-premium" : ""
                  )} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 text-[#E5E5E5]/60 font-light text-sm leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
