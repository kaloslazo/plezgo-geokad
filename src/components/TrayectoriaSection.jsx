import { motion } from 'framer-motion';
import { Award, ChevronRight } from 'lucide-react';
import equipoImg from '../assets/geokad_equipo.jpg';

export default function TrayectoriaSection() {
  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-white rounded-xl p-0 flex flex-col md:flex-row overflow-hidden shadow-none"
        >
          {/* Content Side */}
          <div className="flex-1 flex flex-col justify-center">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-white p-3 rounded-lg border border-slate-200 shrink-0">
                <Award className="w-6 h-6 text-navy" />
              </div>
              <div>
                <motion.h2
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-2xl font-bold text-navy-dark leading-tight"
                >
                  Nuestra Trayectoria
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-base font-semibold text-yellow-500 mt-1"
                >
                  {new Date().getFullYear() - 2018} Años Cumpliendo Objetivos
                </motion.p>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-navy-dark/70 leading-relaxed mb-6 max-w-lg"
            >
              Con más de {new Date().getFullYear() - 2018} años en el terreno, nuestro compromiso con la excelencia ha guiado cada proyecto. Nuestra experiencia se traduce en resultados que superan las expectativas.
            </motion.p>

            <motion.button
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.95 }}
              className="self-start px-0 py-2 text-navy hover:text-navy-dark font-bold text-sm flex items-center gap-2 group border-b-2 border-transparent hover:border-yellow-500 transition-all"
            >
              CONOCE MÁS
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-full max-w-sm mx-auto md:max-w-none md:w-[400px] relative aspect-square flex items-center justify-center mt-8 md:mt-0"
          >
            <div className="relative w-full h-full rounded-lg overflow-hidden group">
              {/* Yellow Gradient Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/40 via-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

              {/* Default subtle overlay */}
              <div className="absolute inset-0 bg-navy/5 group-hover:opacity-0 transition-opacity duration-300 z-10" />

              <img
                src={equipoImg}
                alt="Equipo Geokad"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 border border-slate-200"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
