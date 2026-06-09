"use client";

import { motion } from "framer-motion";

const locations = [
  {
    name: "Clínica Cardio e Ped",
    address: "Edf. Vitraux, Av. Anita Garibaldi, 43 Sala 502\nRio Vermelho — Salvador, BA",
  },
  {
    name: "Clínica Crescer Salvador",
    address: "Rua Das Dálias, 493\nPituba — Salvador, BA",
  },
  {
    name: "Cora Consultórios",
    address: "Av. Praia de Itapuã, 1902 — Primeiro andar\nLauro de Freitas, BA",
  },
];

export default function LocationsSection() {
  return (
    <section id="locais" className="bg-primary py-24 md:py-36">
      <div className="mx-auto px-6 md:px-10 max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-14 md:mb-20 text-center"
        >
          <h2 className="font-display font-medium text-3xl md:text-4xl lg:text-5xl text-accent leading-tight">
            Onde realizo minhas consultas
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="flex flex-col"
            >
              <div className="w-8 h-0.5 bg-accent mb-5" />
              <h3 className="font-display font-medium text-lg md:text-xl text-secondary leading-snug mb-3">
                {loc.name}
              </h3>
              <p className="text-secondary/60 font-body text-sm md:text-base leading-relaxed whitespace-pre-line">
                {loc.address}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
