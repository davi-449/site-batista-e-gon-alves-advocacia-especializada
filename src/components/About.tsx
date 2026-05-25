import { CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";

export const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 relative">
            <Reveal>
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/5 rounded-full -z-10" />
                <img
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=1200"
                  alt="Professional lawyer"
                  className="rounded-2xl shadow-2xl relative z-10"
                />
                <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-2xl shadow-xl z-20 hidden md:block border border-slate-100">
                  <p className="text-4xl font-bold text-primary mb-1">15+</p>
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                    Anos de Experiência
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="flex-1">
            <Reveal>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-muted-foreground mb-4">
                Sobre o Escritório
              </h2>
            </Reveal>
            <Reveal>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
                Compromisso inabalável com a sua <span className="text-muted-foreground">tranquilidade</span>
              </h3>
            </Reveal>
            <Reveal>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Fundado com o propósito de oferecer uma advocacia artesanal e altamente especializada, o escritório Batista & Gonçalves destaca-se pela abordagem estratégica em casos complexos de Direito de Família.
              </p>
            </Reveal>

            <div className="space-y-4 mb-10">
              {[
                "Atendimento Personalizado e Discreto",
                "Estratégias Jurídicas de Alta Performance",
                "Foco em Soluções Consensuais e Ágeis",
                "Transparência Total em Todas as Etapas",
              ].map((item, index) => (
                <Reveal key={index}>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                    <span className="text-lg font-medium">{item}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <a
                href="https://wa.me/5511972530241"
                className="inline-flex items-center justify-center bg-primary text-primary-foreground px-10 py-4 rounded-md font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/10"
              >
                Conhecer Nossa História
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
