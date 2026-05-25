import { ShieldCheck, Users, HeartHandshake, Gavel, FileText, ClipboardList } from "lucide-react";
import { Reveal } from "./Reveal";

const expertiseAreas = [
  {
    icon: <Gavel className="h-8 w-8" />,
    title: "Divórcio Judicial e Extrajudicial",
    description: "Condução técnica e humanizada para a dissolução do matrimônio com agilidade.",
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "Guarda e Regulamentação de Visitas",
    description: "Priorizando o bem-estar e o interesse superior dos filhos em todas as decisões.",
  },
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    title: "Pensão Alimentícia",
    description: "Fixação, revisão e execução de alimentos com rigor técnico e eficácia.",
  },
  {
    icon: <FileText className="h-8 w-8" />,
    title: "Inventário e Partilha de Bens",
    description: "Assessoria completa para a organização e transferência de patrimônio familiar.",
  },
  {
    icon: <HeartHandshake className="h-8 w-8" />,
    title: "União Estável",
    description: "Reconhecimento, dissolução e planejamento de regime de bens.",
  },
  {
    icon: <ClipboardList className="h-8 w-8" />,
    title: "Planejamento Sucessório",
    description: "Estratégias jurídicas para a proteção e preservação do legado familiar.",
  },
];

export const Expertise = () => {
  return (
    <section id="expertise" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Reveal>
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Áreas de Atuação
            </h2>
          </Reveal>
          <Reveal>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
              Especialização que gera <br />
              <span className="text-muted-foreground italic">segurança jurídica</span>
            </h3>
          </Reveal>
          <Reveal>
            <p className="text-lg text-muted-foreground">
              Nosso escritório foca exclusivamente em demandas de Direito de Família e Sucessões, garantindo uma expertise profunda e atualizada.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertiseAreas.map((area, index) => (
            <Reveal key={index}>
              <div className="group p-8 rounded-2xl border border-slate-100 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                <div className="mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                  {area.icon}
                </div>
                <h4 className="text-xl font-bold mb-4 tracking-tight">{area.title}</h4>
                <p className="text-muted-foreground leading-relaxed">
                  {area.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
