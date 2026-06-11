"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { WA_LINK } from "@/lib/constants";

export default function StickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex w-[80vw] lg:w-auto"
        >
          <div className="w-full flex items-center gap-4 bg-secondary/95 backdrop-blur-md rounded-full px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.25)]">

            {/* WhatsApp icon */}
            <div className="w-9 h-9 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" fill="#25D366"/>
                <path d="M17.003 14.884c-.277-.139-1.638-.808-1.892-.9-.254-.092-.439-.139-.624.139-.185.277-.716.9-.877 1.085-.162.185-.323.208-.6.07-.277-.14-1.17-.431-2.228-1.374-.824-.734-1.38-1.64-1.542-1.917-.162-.277-.017-.427.122-.565.124-.124.277-.323.416-.485.138-.162.184-.277.277-.462.092-.185.046-.347-.023-.485-.07-.139-.624-1.503-.854-2.058-.225-.54-.454-.467-.624-.475l-.531-.01c-.185 0-.485.07-.739.347-.254.277-.97.948-.97 2.312 0 1.364.993 2.682 1.131 2.867.139.185 1.955 2.986 4.737 4.188.662.286 1.178.457 1.58.585.664.211 1.268.181 1.746.11.533-.08 1.638-.67 1.869-1.317.231-.647.231-1.202.162-1.317-.07-.116-.254-.185-.531-.324z" fill="white"/>
              </svg>
            </div>

            {/* Divider */}
            <div className="w-px h-5 bg-primary/20" />

            {/* CTA */}
            <Link
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-accent text-secondary font-body font-semibold text-sm px-5 py-2 rounded-full hover:bg-accent/90 transition-colors duration-200 ml-auto lg:ml-0"
            >
              Agende sua consulta
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
