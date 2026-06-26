"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { CTAButton } from "@/components/ui/CTAButton";
import { WA_LINK } from "@/lib/constants";

const faqs = [
  {
    q: "A Dra. Juliana atende por convênio ou só particular?",
    a: "Atende por convênio e particular. Entre em contato pelo WhatsApp para confirmar se o seu plano é aceito e agendar sua consulta.",
  },
  {
    q: "Tem atendimento com urgência?",
    a: "Sim. Quando a criança precisa de atenção rápida — falta de ar, chiado intenso ou febre alta — o atendimento com urgência é possível. Consulte disponibilidade pelo WhatsApp.",
  },
  {
    q: "A consulta inclui retorno?",
    a: "Sim. O retorno faz parte do acompanhamento. Após a consulta, é possível agendar o retorno para avaliar a evolução do tratamento e ajustar a conduta se necessário.",
  },
  {
    q: "Qual a diferença entre Pediatra e Pneumopediatra?",
    a: "A Pediatria cuida da saúde integral da criança. A Pneumopediatria é a subespecialidade focada em doenças do aparelho respiratório (asma, rinite, bronquiolite, pneumonias, tosse crônica, chiado).",
  },
  {
    q: "Quando devo procurar uma pneumopediatra?",
    a: "Se houver falta de ar, chiado no peito, tosse persistente, pneumonias de repetição, crises noturnas ou piora com exercício/infecções.",
  },
  {
    q: "Asma tem cura?",
    a: "A asma é uma condição controlável. Com diagnóstico correto e tratamento regular, a criança pode ter vida ativa e sem limitações.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="relative w-full bg-secondary py-16 md:py-36">
      <div className="mx-auto px-6 md:px-10 max-w-7xl">

        <div className="flex flex-col md:flex-row gap-16 md:gap-20">

          {/* Lado esquerdo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/3 shrink-0 flex flex-col gap-6"
          >
            <h2 className="font-display font-medium text-3xl md:text-4xl lg:text-5xl text-accent leading-tight">
              Perguntas Frequentes
            </h2>
            <p className="text-primary/60 font-body text-base leading-relaxed">
              Dúvidas sobre atendimento de Pediatria em Salvador, convênios, urgência ou retorno? Respondemos as mais comuns abaixo — e estamos no WhatsApp para o que mais precisar.
            </p>
            <CTAButton
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              label="Falar pelo WhatsApp"
            />
          </motion.div>

          {/* Lado direito */}
          <div className="md:flex-1 space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                viewport={{ once: true }}
                className="border-b border-primary/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-3 py-5 text-left group"
                >
                  <span className="font-display font-medium text-base md:text-lg text-primary group-hover:text-accent transition-colors duration-200 leading-snug">
                    {faq.q}
                  </span>
                  <span
                    className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                      open === i ? "bg-accent rotate-45" : "bg-primary/10"
                    }`}
                  >
                    <svg
                      className={`w-3.5 h-3.5 transition-colors duration-300 ${
                        open === i ? "text-primary" : "text-primary/50"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-primary/55 font-body leading-relaxed text-sm md:text-base pb-5">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

        </div>


      </div>
    </section>
  );
}
