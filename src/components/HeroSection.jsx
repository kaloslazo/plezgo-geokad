import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import heroImage from '../assets/banner.png'; // Asegúrate de guardar la imagen como src/assets/hero.jpg

export default function HeroSection() {
  return (
    <section id="inicio" className="relative h-[65vh] min-h-[800px] flex items-center bg-navy-dark overflow-hidden">
      {/* Background Image & Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-navy-dark/90 to-transparent z-10"></div>
        <img
          src={heroImage}
          alt="Geokad Field Work"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-left"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight tracking-tight">
            Precisión y Puntualidad en <span className="text-yellow-500">Soluciones Territoriales</span>
          </h1>
          <p className="text-base sm:text-lg text-blue-100 mb-8 leading-relaxed max-w-xl font-light border-l-2 border-yellow-500 pl-4">
            Expertos en topografía, geodesia y fotogrametría en todo el Perú. Garantizamos precisión técnica y seguridad legal.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-2.5 bg-yellow-500 text-navy hover:bg-yellow-400 transition font-bold rounded-md flex items-center gap-2">
              Contáctanos Ahora
              <ChevronRight size={16} />
            </button>
            <button className="px-6 py-2.5 bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 transition font-medium rounded-md">
              Nuestros Servicios
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



