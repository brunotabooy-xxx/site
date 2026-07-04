import { Instagram, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl font-bold text-white mb-6">
              Sua <span className="italic font-normal text-gold-premium">Agência</span>
            </h3>
            <p className="text-[#E5E5E5]/60 font-light max-w-sm mb-8 leading-relaxed">
              Especialistas em crescimento, marketing digital e posicionamento de marca. Transformamos negócios comuns em líderes de mercado.
            </p>
            
            <div className="flex items-center gap-4">
              <a href="https://instagram.com/suaagencia" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-sm bg-white/5 border border-white/5 flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              {/* Add other socials here */}
            </div>
          </div>

          <div>
            <h4 className="text-xs text-[#E5E5E5]/80 font-bold uppercase tracking-widest mb-6">Contato</h4>
            <ul className="space-y-4">
              <li>
                <a href="https://wa.me/5551981582637" target="_blank" rel="noopener noreferrer" className="text-[#E5E5E5]/60 font-light hover:text-gold-premium transition-colors flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gold-premium" />
                  (51) 98158-2637
                </a>
              </li>
              <li>
                <a href="mailto:brunotabooy@gmail.com" className="text-[#E5E5E5]/60 font-light hover:text-gold-premium transition-colors flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gold-premium" />
                  brunotabooy@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs text-[#E5E5E5]/80 font-bold uppercase tracking-widest mb-6">Atendimento</h4>
            <ul className="space-y-4">
              <li className="text-[#E5E5E5]/60 font-light">
                <span className="block text-white font-medium mb-1">Segunda a Sexta</span>
                09:00 às 18:00
              </li>
              <li className="text-[#E5E5E5]/60 font-light">
                <span className="block text-white font-medium mb-1">Sábados, Domingos e Feriados</span>
                Fechado
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#E5E5E5]/40 text-xs uppercase tracking-widest font-bold">
            © {currentYear} Sua Agência. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-xs uppercase tracking-widest font-bold">
            <a href="#" className="text-[#E5E5E5]/40 hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="text-[#E5E5E5]/40 hover:text-white transition-colors">Política</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
