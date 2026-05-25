import { MapPin, Phone, MessageSquare, Scale, Instagram, Linkedin, Facebook } from "lucide-react";

export const Footer = () => {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Scale className="h-8 w-8 text-white" />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tighter leading-none">
                  BATISTA & GONÇALVES
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-medium">
                  Advocacia Especializada
                </span>
              </div>
            </div>
            <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
              Referência em Direito de Família e Sucessões, unindo tradição, inovação e um compromisso absoluto com a defesa dos interesses de nossos clientes.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-white hover:text-primary transition-all">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-white hover:text-primary transition-all">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-white hover:text-primary transition-all">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 tracking-tight">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-slate-400 mt-1 shrink-0" />
                <a 
                  href="https://www.google.com/maps?q=-23.707949,-46.43361" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  R. Mal. Artur da Costa e Silva, 323 <br />
                  Vila Sueli, Ribeirão Pires - SP <br />
                  09426-100
                </a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="h-5 w-5 text-slate-400 shrink-0" />
                <span>11 97253-0241</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare className="h-5 w-5 text-slate-400 shrink-0" />
                <a href="https://wa.me/5511972530241" className="text-slate-400 hover:text-white transition-colors">
                  Falar no WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 tracking-tight">Navegação</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-slate-400 hover:text-white transition-colors">Início</a></li>
              <li><a href="#expertise" className="text-slate-400 hover:text-white transition-colors">Especialidades</a></li>
              <li><a href="#about" className="text-slate-400 hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-white transition-colors">Agendar Consulta</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm text-center md:text-left">
            © 2026 Batista & Gonçalves Advocacia Especializada. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-300">Privacidade</a>
            <a href="#" className="hover:text-slate-300">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
