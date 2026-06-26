"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const audiences = [
  {
    title: "Pediatria",
    subtitle: "Acompanhamento integral",
    description:
      "Consultas de rotina, orientação em sono, alimentação, vacinação e desenvolvimento. Um olhar completo para cada fase da infância, sempre com escuta atenta aos pais e às necessidades da criança.",
    image: "/pediatria.jpg",
  },
  {
    title: "Pneumopediatria",
    subtitle: "Saúde respiratória",
    description:
      "Avaliação e tratamento de asma, rinite, bronquiolite, pneumonias e infecções de repetição. Mais que tratar crises, meu trabalho é prevenir complicações, controlar sintomas e devolver qualidade de vida.",
    image: "/pneumopediatria.jpg",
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
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20">
          <div className="md:w-1/2 shrink-0 space-y-6">
            <h2 className="font-display font-medium text-3xl md:text-4xl lg:text-5xl text-accent leading-tight">
              Atendimento de Pediatria com tempo, cuidado e verdade.
            </h2>
            <div className="w-4/5 aspect-[4/3] rounded-3xl overflow-hidden relative">
              <Image
                src="/medical-teleconsultation.jpg"
                alt="Atendimento pediátrico"
                fill
                quality={90}
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="md:flex-1 space-y-5 text-secondary font-body text-base md:text-lg leading-relaxed">
            <p>Nem toda tosse é "normal", nem toda falta de ar é "fase". Por trás de cada sintoma existe uma criança que precisa respirar bem para crescer bem — e uma família que merece clareza e tranquilidade.</p>
            <p>Escolhi a Pneumopediatria porque a respiração é a base da vida. Quando ela está protegida, o sono melhora, a energia volta, o aprendizado flui e a casa respira alívio.</p>
            <p>É assim que trabalho: escuta primeiro, conduta responsável depois. Sem atalhos. Com ciência atualizada, linguagem acessível — e capacidade de agir com urgência quando a situação pede.</p>
            <p>Meu compromisso vai além da consulta: prevenir, diagnosticar e tratar com precisão; orientar com calma; e acompanhar de perto com retorno para garantir a evolução do tratamento.</p>
            <p>Para que você não saia apenas com uma receita, mas com a certeza do caminho a seguir — em consulta dedicada, sem pressa, com atenção real à sua criança.</p>
          </div>
        </div>
      </motion.div>


    </section>

    <section id="para-quem-cards" className="bg-secondary py-20 md:py-32">
      <div className="mx-auto px-6 md:px-10 max-w-7xl">
        <h2 className="font-display font-medium text-3xl md:text-4xl lg:text-5xl text-accent leading-tight mb-14 md:mb-20 text-center">
          Atendimento de Pediatria e Pneumopediatria
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {audiences.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="space-y-4"
            >
              <div className="w-full aspect-[16/9] rounded-3xl overflow-hidden relative bg-primary/10">
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    quality={90}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                )}
              </div>
              <h3 className="font-display font-medium text-xl md:text-2xl text-primary leading-snug">
                {item.title}
              </h3>
              <p className="text-accent font-body text-sm">{item.subtitle}</p>
              <div className="w-8 h-0.5 bg-accent" />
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
