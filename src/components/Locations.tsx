"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const locations = [
  {
    name: "Clínica Cardio e Ped",
    address: "Edf. Vitraux, Av. Anita Garibaldi, 43 Sala 502\nRio Vermelho — Salvador, BA",
    image: "/clinica-cardio-ped.png",
    mapsUrl: "https://maps.app.goo.gl/jMJTZJdhD5b6YdVp7",
  },
  {
    name: "Clínica Crescer Salvador",
    address: "Rua Das Dálias, 493\nPituba — Salvador, BA",
    image: "/clinica-crescer.webp",
    mapsUrl: "https://share.google/n3FPyVc6No7vQe4WL",
  },
  {
    name: "Cora Consultórios",
    address: "Av. Praia de Itapuã, 1902 — Primeiro andar\nLauro de Freitas, BA",
    image: "/cora-consultorios.png",
    mapsUrl: "https://share.google/DrMkQ7Tp6msqeD6WR",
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
            Pediatria em Salvador e Lauro de Freitas
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="flex flex-col space-y-4 cursor-pointer"
            >
              <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden relative bg-secondary/10">
                {loc.image && (
                  <Image
                    src={loc.image}
                    alt={loc.name}
                    fill
                    quality={90}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                )}
              </div>
              <div className="w-8 h-0.5 bg-accent" />
              {loc.mapsUrl ? (
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display font-medium text-lg md:text-xl text-secondary leading-snug hover:text-accent transition-colors duration-200 inline-flex items-center gap-2 group"
                >
                  {loc.name}
                  <svg className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </a>
              ) : (
                <h3 className="font-display font-medium text-lg md:text-xl text-secondary leading-snug">
                  {loc.name}
                </h3>
              )}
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
