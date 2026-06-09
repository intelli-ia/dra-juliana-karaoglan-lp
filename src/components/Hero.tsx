"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CTAButton } from "@/components/ui/CTAButton";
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
        className="absolute top-0 left-0 right-0 z-0 lg:hidden"
        style={{ height: "44%" }}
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
        <div className="container mx-auto px-6 md:px-32 relative z-10 pt-[49vh] lg:pt-0 lg:-mt-20">
          <div className="max-w-3xl space-y-7 lg:space-y-9">

            {/* H1 */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="font-display font-medium text-[1.7rem] md:text-[3rem] lg:text-[3.8rem] leading-[1.18]"
            >
              <span className="block">Cuidar da respiração</span>
              <span className="block">é cuidar da infância.</span>
            </motion.h1>

            {/* Subtítulo */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-secondary/70 font-body text-base md:text-xl leading-relaxed max-w-sm lg:max-w-md"
            >
              Atendimento particular em Pediatria e Pneumopediatria com a Dra. Juliana Karaoglan,
              experiência, acolhimento e orientação clara para famílias em Salvador.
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
                size="lg"
              />
              <CTAButton
                href="#sobre"
                variant="outline"
                label="Saiba mais"
                size="lg"
              />
            </motion.div>

          </div>
        </div>


      </div>

    </section>
  );
}
