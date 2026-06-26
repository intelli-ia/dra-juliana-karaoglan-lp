"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CTAButton } from "@/components/ui/CTAButton";
import { VectorLogo } from "@/components/ui/VectorLogo";
import { WA_LINK } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen bg-white overflow-hidden"
    >
      {/* Imagem mobile — colada no topo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        className="absolute left-0 right-0 z-0 lg:hidden"
        style={{ top: "-8%", height: "44%" }}
      >
        <Image
          src="/dra-juliana.png"
          alt="Dra. Juliana Karaoglan"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center top" }}
        />
      </motion.div>

      {/* Imagem — altura total da hero, centralizada horizontalmente */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        className="absolute top-0 bottom-0 z-0 hidden lg:block"
        style={{ left: "58%", transform: "translateX(-50%)", width: "55%" }}
      >
        <div className="relative w-full h-full overflow-hidden">
          <Image
            src="/dra-juliana.png"
            alt="Dra. Juliana Karaoglan"
            fill
            priority
            quality={95}
            sizes="55vw"
            className="object-cover"
            style={{ objectPosition: "center top" }}
          />
        </div>
      </motion.div>



      {/* Borda da próxima sessão aparecendo */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-secondary rounded-t-[5rem] z-20" />

      {/* Wrapper: flex-col mobile / centrado desktop */}
      <div className="relative h-full flex flex-col lg:items-center lg:justify-center">

        {/* Conteúdo */}
        <div className="container mx-auto px-6 md:px-32 relative z-10 pt-[42vh] lg:pt-0 lg:-mt-20">
          <div className="max-w-3xl space-y-3 lg:space-y-6">

            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            >
              <VectorLogo className="text-secondary w-44 md:w-56 h-auto" />
            </motion.div>

            {/* H1 */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="font-display font-medium text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[1.18]"
            >
              <span className="block">Pediatra em Salvador</span>
              <span className="block">com consulta dedicada.</span>
            </motion.h1>

            {/* H2 */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="!font-body font-bold text-sm md:text-xl text-secondary/80 leading-snug max-w-sm lg:max-w-md"
            >
              Atendimento de Pediatria com urgência, retorno e escuta real — do primeiro sintoma ao acompanhamento.
            </motion.h2>

            {/* Subtítulo */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-secondary/70 font-body text-sm md:text-lg leading-relaxed max-w-sm lg:max-w-md"
            >
              Convênio e particular. Consulta com retorno incluso. Dra. Juliana Karaoglan —
              pediatra experiente há mais de 17 anos, atendendo famílias em Salvador e Lauro de Freitas.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex items-center gap-4"
            >
              <CTAButton
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                label="Agende sua consulta"
                size="default"
              />
              <CTAButton
                href="#sobre"
                variant="outline"
                label="Saiba mais"
                size="default"
              />
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-3 md:gap-6"
            >
              {[
                { value: "+17 anos", label: "de experiência" },
                { value: "Convênio e\nParticular", label: "formas de atendimento" },
                { value: "Consulta com\nRetorno", label: "incluso na consulta" },
              ].map((stat, i) => (
                <div key={i} className={`flex flex-col ${i < 2 ? "pr-6 border-r border-secondary/20" : ""}`}>
                  <span className="font-display font-medium text-xs md:text-lg leading-tight whitespace-pre-line text-accent">
                    {stat.value}
                  </span>
                  <span className="font-body text-xs md:text-sm text-secondary/60 leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>

          </div>
        </div>


      </div>

    </section>
  );
}
