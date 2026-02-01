import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import nosotrosImage from '../assets/nosotros.png';

export default function AboutSection() {
  return (
    <section id="nosotros" className="bg-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-md overflow-hidden border border-slate-200">
              <img
                src={nosotrosImage}
                alt="Equipo Geokad en campo"
                className="w-full h-auto object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-navy/5 mix-blend-multiply opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-0.5 w-8 bg-yellow-500"></div>
              <span className="text-yellow-500 font-bold tracking-widest uppercase text-xs">Nuestra Trayectoria</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-6 leading-tight">
              Precisión Técnica en Geomática e Ingeniería Territorial
            </h2>

            <p className="text-slate-600 leading-relaxed mb-6 text-base">
              Especializados en levantamientos topográficos, saneamiento físico legal y estudios de ingeniería con tecnología de última generación.
            </p>

            <div className="space-y-4 mb-8 text-sm text-slate-600">
              <p className="leading-relaxed">
                Más de {new Date().getFullYear() - 2018} años brindando soluciones técnicas certificadas bajo normativa IGN y SUNARP. Atendemos proyectos residenciales, comerciales e industriales en todo el territorio peruano.
              </p>
              <p className="leading-relaxed">
                Nuestro equipo multidisciplinario combina experiencia en campo con procesamiento digital avanzado, garantizando resultados confiables y entrega oportuna.
              </p>
            </div>

            <motion.button
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-3 px-6 py-3 bg-navy text-white hover:bg-navy-dark transition-all font-semibold text-sm rounded-md"
            >
              <span>Conocer Más</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}