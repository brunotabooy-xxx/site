import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { cn } from '../utils';

type Question = {
  id: string;
  question: string;
  type: 'text' | 'radio' | 'textarea';
  options?: string[];
  placeholder?: string;
};

const questions: Question[] = [
  { id: 'companyName', question: 'Qual o nome da empresa?', type: 'text', placeholder: 'Sua Empresa LTDA' },
  { id: 'segment', question: 'Qual o seu segmento?', type: 'text', placeholder: 'Ex: Clínica Odontológica, Restaurante, E-commerce...' },
  { id: 'employees', question: 'Quantos funcionários?', type: 'text', placeholder: 'Ex: 1-5, 5-20, 20+' },
  { id: 'timeInMarket', question: 'Quanto tempo de mercado?', type: 'text', placeholder: 'Ex: 2 anos, 10 anos...' },
  { id: 'hasSocialMedia', question: 'Você possui redes sociais ativas?', type: 'radio', options: ['Sim, atualizo frequentemente', 'Sim, mas estão abandonadas', 'Não possuo'] },
  { id: 'investsInAds', question: 'Você anuncia atualmente? (Tráfego Pago)', type: 'radio', options: ['Sim, com agência/gestor', 'Sim, faço sozinho(a)', 'Não anuncio ainda'] },
  { 
    id: 'biggestChallenge', 
    question: 'Qual seu maior desafio hoje?', 
    type: 'radio', 
    options: [
      'Conseguir clientes',
      'Vender mais',
      'Fortalecer a marca',
      'Criar autoridade',
      'Melhorar redes sociais',
      'Gerar leads'
    ] 
  },
  {
    id: 'investment',
    question: 'Quanto pretende investir em marketing por mês?',
    type: 'radio',
    options: [
      'Até R$ 500',
      'R$ 500 a R$ 2.000',
      'R$ 2.000 a R$ 5.000',
      'Acima de R$ 5.000'
    ]
  },
  {
    id: 'urgency',
    question: 'Qual sua urgência para começar?',
    type: 'radio',
    options: [
      'Imediata',
      '30 dias',
      '60 dias',
      'Estou apenas pesquisando'
    ]
  },
  { id: 'contactName', question: 'Qual o seu nome?', type: 'text', placeholder: 'Seu nome completo' },
  { id: 'phone', question: 'Qual seu WhatsApp?', type: 'text', placeholder: '(00) 00000-0000' },
  { id: 'email', question: 'Seu melhor e-mail', type: 'text', placeholder: 'voce@empresa.com' },
  { id: 'location', question: 'Qual sua Cidade/Estado?', type: 'text', placeholder: 'Ex: São Paulo / SP' },
  { id: 'observations', question: 'Alguma observação extra?', type: 'textarea', placeholder: 'Conte um pouco mais sobre seu negócio (opcional)' }
];

export default function Quiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isFinished, setIsFinished] = useState(false);

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsFinished(true);
      // Here you could also send data to an API/backend
      console.log("Quiz Data:", answers);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const generateWhatsAppMessage = () => {
    const text = `Olá!\nAcabei de preencher o diagnóstico no site.\n\n*Empresa:* ${answers.companyName || 'Não informado'}\n*Segmento:* ${answers.segment || 'Não informado'}\n*Funcionários:* ${answers.employees || 'Não informado'}\n*Maior desafio:* ${answers.biggestChallenge || 'Não informado'}\n*Investimento:* ${answers.investment || 'Não informado'}\n\nGostaria de receber um orçamento.`;
    const encodedText = encodeURIComponent(text);
    return `https://wa.me/5551981582637?text=${encodedText}`;
  };

  const progress = ((currentStep) / questions.length) * 100;

  const currentQ = questions[currentStep];

  return (
    <section id="diagnostico" className="py-24 relative overflow-hidden bg-black">
      <div className="container mx-auto px-6 relative z-10">
        
        {!isFinished && (
          <div className="max-w-3xl mx-auto mb-16 text-center">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Diagnóstico <span className="italic font-normal text-gold-premium">Gratuito</span>
            </h2>
            <p className="text-[#E5E5E5]/60 font-light">Descubra exatamente o que sua empresa precisa para crescer. Leva menos de 2 minutos.</p>
          </div>
        )}

        <div className="max-w-2xl mx-auto w-full">
          <div className="glass-panel rounded-xl p-6 md:p-12 min-h-[400px] flex flex-col relative">
            
            <AnimatePresence mode="wait">
              {!isFinished ? (
                <motion.div
                  key="quiz-content"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 flex flex-col"
                >
                  {/* Progress Bar */}
                  <div className="w-full bg-[#1A1A1A] rounded-sm h-1 mb-8 overflow-hidden">
                    <motion.div 
                      className="bg-gold-premium h-1 rounded-sm"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  
                  <div className="text-gold-premium text-[10px] tracking-[0.2em] uppercase font-bold mb-4">
                    Passo {currentStep + 1} de {questions.length}
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-display font-bold italic text-white mb-8">
                    {currentQ.question}
                  </h3>
                  
                  <div className="flex-1">
                    {currentQ.type === 'text' && (
                      <input
                        type="text"
                        value={answers[currentQ.id] || ''}
                        onChange={(e) => setAnswers({ ...answers, [currentQ.id]: e.target.value })}
                        placeholder={currentQ.placeholder}
                        className="w-full bg-white/5 border border-white/5 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-gold-premium/50 transition-colors text-lg"
                        onKeyDown={(e) => e.key === 'Enter' && answers[currentQ.id] && handleNext()}
                        autoFocus
                      />
                    )}

                    {currentQ.type === 'textarea' && (
                      <textarea
                        value={answers[currentQ.id] || ''}
                        onChange={(e) => setAnswers({ ...answers, [currentQ.id]: e.target.value })}
                        placeholder={currentQ.placeholder}
                        className="w-full bg-white/5 border border-white/5 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-gold-premium/50 transition-colors text-lg h-32 resize-none"
                      />
                    )}
                    
                    {currentQ.type === 'radio' && currentQ.options && (
                      <div className="grid gap-3">
                        {currentQ.options.map((option) => (
                          <button
                            key={option}
                            onClick={() => {
                              setAnswers({ ...answers, [currentQ.id]: option });
                              // Auto advance on radio selection
                              setTimeout(handleNext, 300);
                            }}
                            className={cn(
                              "text-left px-6 py-4 rounded-xl border transition-all duration-300 w-full text-sm font-medium",
                              answers[currentQ.id] === option 
                                ? "bg-white/5 border-gold-premium/50 text-white" 
                                : "bg-white/5 border-white/5 text-[#E5E5E5]/80 hover:border-gold-premium/30 hover:text-white"
                            )}
                          >
                            <div className="flex items-center gap-3">
                              <div className={cn(
                                "w-4 h-4 rounded-sm border flex items-center justify-center",
                                answers[currentQ.id] === option ? "border-gold-premium bg-gold-premium/20" : "border-white/20"
                              )}>
                                {answers[currentQ.id] === option && (
                                  <div className="w-2 h-2 bg-gold-premium rounded-sm" />
                                )}
                              </div>
                              {option}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-white/10 flex justify-between items-center">
                    <button
                      onClick={handlePrev}
                      disabled={currentStep === 0}
                      className="text-[#E5E5E5]/50 hover:text-white disabled:opacity-0 transition-colors flex items-center gap-2 text-xs uppercase tracking-widest font-bold"
                    >
                      <ArrowLeft className="w-4 h-4" /> Anterior
                    </button>
                    
                    <button
                      onClick={handleNext}
                      disabled={!answers[currentQ.id] && currentQ.id !== 'observations'} // disable if empty, except for observations
                      className="px-6 py-3 bg-gold-premium text-black font-bold uppercase tracking-widest text-xs rounded-sm shadow-lg shadow-gold-premium/10 disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-110 transition-all flex items-center gap-2"
                    >
                      {currentStep === questions.length - 1 ? 'Finalizar' : 'Próxima'} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="quiz-result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-20 h-20 bg-gold-premium/10 rounded-full flex items-center justify-center mb-8">
                    <CheckCircle2 className="w-10 h-10 text-gold-premium" />
                  </div>
                  <h3 className="text-3xl font-display italic font-bold text-white mb-4">
                    Analisamos suas respostas.
                  </h3>
                  <p className="text-xl text-[#E5E5E5]/60 font-light mb-8 max-w-lg leading-relaxed">
                    Sua empresa possui um <span className="text-white font-medium">excelente potencial de crescimento</span>. 
                    Agora basta falar conosco para receber um diagnóstico personalizado detalhado.
                  </p>
                  
                  <a
                    href={generateWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-8 py-5 bg-gold-premium hover:brightness-110 text-black text-xs uppercase tracking-widest font-bold rounded-sm transition-all duration-300 flex items-center justify-center gap-3 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(197,160,89,0.3)]"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Falar no WhatsApp
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
            
          </div>
        </div>
      </div>
    </section>
  );
}
