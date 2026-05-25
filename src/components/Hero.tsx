import { ArrowRight, Star } from "lucide-react";
import { Reveal } from "./Reveal";

export const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-slate-50 opacity-50 skew-x-12 translate-x-32" />
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <Reveal>
              <div className="inline-flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full mb-6">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-primary text-primary" />
                  ))}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  4.9 de 5 baseado em 254 avaliações
                </span>
              </div>
            </Reveal>

            <Reveal>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                Excelência Jurídica <br />
                <span className="text-muted-foreground">em Direito de Família</span>
              </h1>
            </Reveal>

            <Reveal>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl">
                Protegendo o que é mais importante para você com discrição, agilidade e o mais alto padrão de especialização jurídica.
              </p>
            </Reveal>

            <Reveal>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a
                  href="https://wa.me/5511972530241"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md font-bold text-lg hover:bg-primary/90 transition-all group"
                >
                  Agendar Consultoria Especializada
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#expertise"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-md font-bold text-lg border border-slate-200 hover:bg-slate-50 transition-all"
                >
                  Conhecer Atuação
                </a>
              </div>
            </Reveal>
          </div>

          <div className="flex-1 relative">
            <Reveal>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1200"
                  alt="Law Office"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </Reveal>
            
            {/* Float Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl hidden md:block border border-slate-100 animate-bounce-slow">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-primary/5 rounded-full flex items-center justify-center">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold">Ribeirão Pires - SP</p>
                  <p className="text-xs text-muted-foreground">Vila Sueli</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
