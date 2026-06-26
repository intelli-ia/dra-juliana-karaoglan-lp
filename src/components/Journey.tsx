"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { CTAButton } from "@/components/ui/CTAButton";
import { WA_LINK } from "@/lib/constants";

const steps = [
  {
    number: "01",
    label: "Primeiro passo",
    title: "Agendamento",
    description: "Você escolhe o melhor horário e recebe instruções simples de pré-consulta.",
  },
  {
    number: "02",
    label: "Segundo passo",
    title: "Escuta e história clínica",
    description: "Entendo o contexto da criança, sintomas, rotina e principais preocupações da família.",
  },
  {
    number: "03",
    label: "Terceiro passo",
    title: "Exame e diagnóstico",
    description: "Avaliação minuciosa, revisão de exames (se houver) e definição diagnóstica responsável.",
  },
  {
    number: "04",
    label: "Quarto passo",
    title: "Plano de cuidado",
    description: "Tratamento individualizado, com orientações claras para casa, sinais de alerta — e retorno agendado para garantir a evolução.",
  },
  {
    number: "05",
    label: "Último passo",
    title: "Retorno e acompanhamento",
    description: "Consulta de retorno inclusa para ajuste de conduta, prevenção de novas crises e canal aberto para dúvidas.",
  },
];

export default function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  const lineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={sectionRef} className="relative w-full bg-primary py-24 md:py-36 overflow-hidden">

      <div className="relative z-10 mx-auto px-6 md:px-10 max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-accent font-body font-semibold text-sm uppercase tracking-widest mb-3 block">
            Etapas do atendimento
          </span>
          <h2 className="font-display font-medium text-3xl md:text-4xl lg:text-5xl text-accent leading-tight">
            Como funciona?
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative max-w-4xl mx-auto">

          {/* Linha de fundo (estática) */}
          <div
            ref={lineRef}
            className="absolute left-1/2 top-0 bottom-0 w-px bg-secondary/15 -translate-x-1/2 hidden md:block"
          />

          {/* Linha de progresso (animada) */}
          <motion.div
            className="absolute left-1/2 top-0 w-px bg-accent -translate-x-1/2 hidden md:block origin-top"
            style={{ height: lineHeight }}
          />

          <div className="flex flex-col gap-16 md:gap-0">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={step.number}
                  className={`relative flex items-center md:mb-16 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -32 : 32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`w-full md:w-[calc(50%-2.5rem)] ${isLeft ? "md:text-right md:pr-10" : "md:text-left md:pl-10"}`}
                  >
                    <p className="text-accent font-body text-xs uppercase tracking-widest mb-2">
                      {step.label}
                    </p>
                    <h3 className="font-display font-medium text-2xl md:text-3xl text-secondary leading-snug mb-2">
                      {step.title}
                    </h3>
                    <p className="text-secondary/60 font-body text-sm md:text-base leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>

                  {/* Círculo na linha central */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-accent items-center justify-center shrink-0 z-10 shadow-[0_0_20px_rgba(222,142,120,0.3)]"
                  >
                    <span className="font-display font-bold text-primary text-xs">
                      {step.number}
                    </span>
                  </motion.div>

                  <div className="hidden md:block w-[calc(50%-2.5rem)]" />
                </div>
              );
            })}
          </div>

        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mt-16 md:mt-20"
        >
          <CTAButton
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            label="Agende sua consulta"
            size="lg"
          />
        </motion.div>

      </div>
    </section>
  );
}
