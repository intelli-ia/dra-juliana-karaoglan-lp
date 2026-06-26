"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function DraJulianaSection() {
  return (
    <section id="sobre" className="bg-secondary min-h-screen flex items-center justify-center py-24 md:py-36">
      <div className="mx-auto px-6 md:px-10 max-w-7xl w-full">
        <div className="w-full flex flex-col md:flex-row items-center gap-12 md:gap-20">

          {/* Imagem */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full md:w-2/5 shrink-0 aspect-[3/4] rounded-2xl overflow-hidden relative"
          >
            <Image
              src="/dra-juliana.png"
              alt="Dra. Juliana Karaoglan"
              fill
              quality={92}
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover object-top"
            />
          </motion.div>

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            className="md:flex-1 flex flex-col justify-center"
          >
            <h2 className="font-display font-medium text-3xl md:text-4xl lg:text-5xl text-accent leading-tight mb-3">
              Dra. Juliana Karaoglan
            </h2>
            <p className="text-primary/40 font-body text-sm mb-8 tracking-wide">
              CRM 17.186 &nbsp;·&nbsp; RQE 9.352 &nbsp;·&nbsp; RQE 9.353
            </p>

            <div className="space-y-5 text-primary/70 font-body text-base md:text-lg leading-relaxed">
              <p>
                Sou médica pela UFBA, fiz residência em Pediatria no Hospital Roberto Santos
                e especialização em Pneumologia Pediátrica na Santa Casa de Misericórdia de São Paulo.
              </p>
              <p>
                Atuo há mais de 17 anos em hospital de grande porte e consultório em Salvador —
                pediatra experiente com foco em prevenção, diagnóstico e tratamento das doenças
                respiratórias da infância. Atendo por convênio e particular, com consulta dedicada
                e retorno incluso para acompanhamento real da sua criança.
              </p>
              <p>
                Mãe da Lara e do Edu, trago para a prática clínica uma escuta atenta,
                linguagem simples e atenção sem pressa — inclusive com atendimento com urgência
                quando o momento pede.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
