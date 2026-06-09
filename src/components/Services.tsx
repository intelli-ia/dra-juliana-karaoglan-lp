"use client";

import { motion } from "framer-motion";

const audiences = [
  {
    title: "Pediatria",
    subtitle: "Acompanhamento integral",
    description:
      "Consultas de rotina, orientação em sono, alimentação, vacinação e desenvolvimento. Um olhar completo para cada fase da infância, sempre com escuta atenta aos pais e às necessidades da criança.",
  },
  {
    title: "Pneumopediatria",
    subtitle: "Saúde respiratória",
    description:
      "Avaliação e tratamento de asma, rinite, bronquiolite, pneumonias e infecções de repetição. Mais que tratar crises, meu trabalho é prevenir complicações, controlar sintomas e devolver qualidade de vida.",
  },
];

export default function ForWhomSection() {
  return (
    <>
    <section id="para-quem" className="bg-primary py-20 md:py-32">

      {/* Conteúdo principal */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mx-auto px-6 md:px-10 max-w-7xl"
      >
        <div className="flex flex-col md:flex-row items-start gap-10 md:gap-20">
          <div className="md:w-1/3 shrink-0">
            <h2 className="font-display font-medium text-3xl md:text-4xl lg:text-5xl text-accent leading-tight">
              A infância pede tempo, cuidado e verdade.
            </h2>
          </div>
          <div className="md:flex-1 space-y-5 text-secondary font-body text-base md:text-lg leading-relaxed">
            <p>Nem toda tosse é "normal", nem toda falta de ar é "fase". Por trás de cada sintoma existe uma criança que precisa respirar bem para crescer bem — e uma família que merece clareza e tranquilidade.</p>
            <p>Escolhi a Pneumopediatria porque a respiração é a base da vida. Quando ela está protegida, o sono melhora, a energia volta, o aprendizado flui e a casa respira alívio.</p>
            <p>É assim que trabalho: escuta primeiro, conduta responsável depois. Sem atalhos. Sem pressa. Com ciência atualizada e linguagem acessível.</p>
            <p>Meu compromisso é simples e exigente: prevenir, diagnosticar e tratar com precisão; orientar com calma; acompanhar de perto.</p>
            <p>Para que você não saia apenas com uma receita, mas com a certeza do caminho a seguir.</p>
          </div>
        </div>
      </motion.div>


    </section>

    <section id="para-quem-cards" className="bg-secondary py-20 md:py-32">
      <div className="mx-auto px-6 md:px-10 max-w-7xl">
        <h2 className="font-display font-medium text-3xl md:text-4xl lg:text-5xl text-accent leading-tight mb-14 md:mb-20">
          Entenda como posso te ajudar
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {audiences.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <h3 className="font-display font-medium text-xl md:text-2xl text-primary leading-snug">
                {item.title}
              </h3>
              <p className="text-accent font-body text-sm mb-4">{item.subtitle}</p>
              <div className="w-8 h-0.5 bg-accent mb-4" />
              <p className="text-primary/60 font-body text-sm md:text-base leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </>
  );
}
