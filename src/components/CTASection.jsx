import { MapPin, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTASection() {
  const handleMapClick = () => {
    window.open('https://www.google.com/maps/place/Av.+Arequipa+2441,+Lince+15046/@-12.0835848,-77.0365289,17z', '_blank');
  };

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/70 backdrop-blur-xl border border-slate-200 rounded-md overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">

            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-bold text-navy-dark mb-4 leading-tight">
                ¿Listo para iniciar su próximo proyecto?
              </h2>
              <p className="text-slate-600 mb-6 font-light leading-relaxed text-sm md:text-base">
                Obtenga asesoría técnica especializada hoy mismo. Garantizamos precisión y cumplimiento normativo en cada etapa de su desarrollo.
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <MapPin size={16} className="text-navy-dark flex-shrink-0" />
                  <span>Av. Arequipa Nro. 2441 Int. 317, Lince, Lima</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <motion.a
                  href="https://wa.me/51941975832?text=Hola,%20vengo%20del%20sitio%20web%20de%20Geokad%20y%20quisiera%20m%C3%A1s%20informaci%C3%B3n."
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2.5 bg-yellow-600 text-white text-sm font-semibold rounded-md hover:bg-yellow-500 transition-all flex items-center justify-center gap-2"
                >
                  <Phone size={16} className="text-white" />
                  Solicitar Cotización
                </motion.a>
                <motion.button
                  onClick={handleMapClick}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2.5 bg-white/50 backdrop-blur-sm border border-slate-200 text-navy-dark text-sm font-semibold rounded-md hover:bg-white/70 transition-all flex items-center justify-center gap-2"
                >
                  <MapPin size={16} className="text-gray-500" />
                  Ver en Google Maps
                </motion.button>
              </div>
            </div>

            <div
              onClick={handleMapClick}
              className="relative h-64 md:h-auto border-t md:border-t-0 md:border-l border-slate-200 bg-slate-100 cursor-pointer group overflow-hidden"
            >
              <iframe
                title="Mapa de ubicación de oficinas Geokad"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.6669888803!2d-77.03652892437344!3d-12.083584842270928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c8f5c3a3f8a3%3A0x6b777478065b25!2sAv.%20Arequipa%202441%2C%20Lince%2015046!5e0!3m2!1ses-419!2spe!4v1709400000000!5m2!1ses-419!2spe&style=feature:all|element:labels|visibility:off&style=feature:road|element:geometry|color:0xe0e0e0&style=feature:landscape|element:geometry|color:0xf5f5f5&style=feature:water|element:geometry|color:0xc9c9c9&disableDefaultUI=1&gestureHandling=none&zoomControl=false&mapTypeControl=false&scaleControl=false&streetViewControl=false&rotateControl=false&fullscreenControl=false"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) contrast(0.9) brightness(1.1)', pointerEvents: 'none' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 opacity-80 group-hover:opacity-90 transition-opacity"
              ></iframe>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}