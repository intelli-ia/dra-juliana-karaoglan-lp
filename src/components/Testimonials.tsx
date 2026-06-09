"use client";

import { motion } from "framer-motion";
import { CTAButton } from "@/components/ui/CTAButton";
import { WA_LINK } from "@/lib/constants";

const testimonials = [
  {
    name: "Patrícia Rabelo",
    role: "Mãe",
    quote:
      "Excelente! Cuidou da minha filha no Hospital Santa Izabel e foi atenciosa, carinhosa, eficiente! Recomendo.",
  },
  {
    name: "Ilana Madureira",
    role: "Mãe",
    quote:
      "Levei minha filha para uma consulta com Dra. Juliana e fiquei encantada. Excelente médica. Explicou tudo direitinho e foi muito atenciosa. Avaliou minha filha com muito cuidado. Com toda certeza é uma profissional que eu recomendo!",
  },
  {
    name: "Natanael Mateo",
    role: "Pai",
    quote:
      "Num momento de desespero, quando nossa filha estava bastante debilitada com uma pneumonia que evoluiu para derrame pleural, Deus colocou a Dra no nosso caminho. Primeiro nos acalmou e prometeu que com fé em Deus minha filha teria a saúde restabelecida; assim foi feito. Grato pela indicação e pela atenção. Nossa pequena filha hoje já tem 7 anos. Deus abençoe!",
  },
  {
    name: "Michele Silva",
    role: "Mãe",
    quote:
      "Sou fã de carteirinha! Pneumopediatra excelente, atenciosa, humana, resolutiva e investigativa. Todos meus pacientes indico para ela de olhos fechados.",
  },
  {
    name: "Carol Hermida",
    role: "Mãe",
    quote:
      "Profissional mais que excelente! Cuida de minha filha desde bebê e não troco por nada!",
  },
  {
    name: "Beatriz Brito",
    role: "Mãe",
    quote:
      "A Dra. Juliana muito atenciosa, ótima profissional, cuidado com cada paciente, deixa as crianças à vontade no atendimento e no ambiente também. Vale a pena!",
  },
  {
    name: "Silvaneide Sousa",
    role: "Mãe",
    quote:
      "Um ambiente tranquilo, aconchegante, limpo e acolhedor. As pessoas que lá trabalham são super educadas. Agradeço pela atenção e carinho com minha filha!",
  },
];

function Stars() {
  return (
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div className="flex flex-col flex-shrink-0 w-72 sm:w-80 h-72 sm:h-80 bg-primary/5 rounded-3xl p-5 sm:p-7 border border-primary/10 mx-2 sm:mx-3">
      <Stars />
      <blockquote className="flex-1 text-primary/65 text-sm leading-relaxed overflow-hidden">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <div className="flex items-center gap-3 border-t border-primary/10 pt-4 mt-4">
        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
          <span className="text-accent font-bold text-xs">{t.name.charAt(0)}</span>
        </div>
        <div>
          <p className="text-primary font-semibold text-sm">{t.name}</p>
          {t.role && <p className="text-accent text-xs">{t.role}</p>}
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const doubled = [...testimonials, ...testimonials];
  const doubledReversed = [...testimonials].reverse().concat([...testimonials].reverse());

  return (
    <section id="depoimentos" className="relative w-full py-20 md:py-36 bg-secondary overflow-hidden">
      <div className="container mx-auto px-6 md:px-16 mb-14 md:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest mb-4 block text-center">
            Depoimentos
          </span>
          <h2 className="font-display font-medium text-3xl md:text-5xl lg:text-6xl text-primary leading-tight max-w-2xl mx-auto text-center">
            O que dizem?
          </h2>
        </motion.div>
      </div>

      {/* Marquee — esquerda para direita */}
      <div className="relative flex overflow-hidden mb-4">
        <motion.div
          className="flex"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        >
          {doubled.map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </motion.div>
      </div>

      {/* Marquee — direita para esquerda */}
      <div className="relative flex overflow-hidden">
        <motion.div
          className="flex"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        >
          {doubledReversed.map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </motion.div>
      </div>


<div className="container mx-auto px-6 md:px-16 mt-16 md:mt-20 flex justify-center">
        <CTAButton
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          label="Agende sua consulta"
        />
      </div>

    </section>
  );
}
