"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CTAButton } from "@/components/ui/CTAButton";
import { WA_LINK } from "@/lib/constants";

export function FinalCTASection() {
  return (
    <section className="relative w-full bg-primary py-24 md:py-36 overflow-hidden">
      <div className="relative z-10 container mx-auto px-6 md:px-16">
        <div className="text-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-8 space-y-6"
          >
            <div className="flex justify-center">
              <Image
                src="/logo-dra-juliana.svg"
                alt="Dra. Juliana Karaoglan"
                width={200}
                height={80}
                className="h-auto w-56 md:w-72"
              />
            </div>
            <h2 className="font-display font-medium text-3xl md:text-4xl lg:text-5xl text-accent leading-tight max-w-2xl mx-auto">
              Você não precisa enfrentar isso sozinho.
            </h2>
            <p className="!font-body text-secondary/70 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              Tosse persistente, chiado no peito ou falta de ar merecem atenção. Quanto antes a criança recebe o cuidado adequado, mais tranquilidade e segurança a família encontra no caminho. Se você chegou até aqui, talvez este seja o momento de cuidar de quem mais importa.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <CTAButton
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              label="Agendar minha consulta"
              size="lg"
              className="w-full sm:w-auto"
            />
            <CTAButton
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              label="Tirar dúvidas pelo WhatsApp"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
