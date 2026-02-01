import { Compass, Satellite, Drone, FileText, MapPin, ArrowRight, Layers, Crosshair } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
// Placeholder imports (using available assets until user provides specific ones)
import img1 from '../assets/geokad-3.jpg';
import img2 from '../assets/geokad-final.jpg';
import img3 from '../assets/geodesia.jpg';
import img4 from "../assets/servicios4.jpg";
import img5 from "../assets/geokad_punto.jpg";
import img6 from "../assets/saneamiento.jpg";

export default function ServicesSection() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const services = [
    {
      id: 1,
      icon: Compass,
      image: img1,
      title: 'Topografía',
      description: 'En proyectos de ingeniería y arquitectura, ofrecemos levantamientos topográficos precisos usando equipos electrónicos avanzados como la Estación Total. Nos especializamos en capturar una «foto» detallada del terreno, incluyendo todos los elementos naturales y artificiales, para producir planos de alta precisión.',
    },
    {
      id: 2,
      icon: Layers,
      image: img2,
      title: 'Servicios Territoriales',
      description: 'Proporcionamos una gama completa de servicios territoriales que incluyen la obtención de Certificados de Búsqueda Catastral de SUNARP, CIRA de MinCultura, y otros documentos relevantes. Nos encargamos de la elaboración y tramitación de expedientes técnicos para asegurar la obtención eficiente de estos documentos en entidades públicas.',
    },
    {
      id: 3,
      icon: Satellite,
      image: img3,
      title: 'Geodesia',
      description: 'Utilizamos la geodesia satelital para obtener un conocimiento preciso de la forma y dimensiones de la Tierra. Esto nos permite determinar puntos con alta exactitud que sirven de referencia esencial para nuestros levantamientos topográficos.',
    },
    {
      id: 4,
      icon: Drone,
      image: img4, // Reuse placeholder
      title: 'Fotogrametría',
      description: 'Técnica avanzada de medición y obtención de información de inmuebles y su entorno mediante fotografías aéreas capturadas por drones. Las imágenes se procesan con software especializado para generar imagenes y mapas precisos, que se aplican en análisis geoespaciales, planificación de proyectos y monitoreo de cambios en el terreno.',
    },
    {
      id: 5,
      icon: FileText,
      image: img6, // Reuse placeholder
      title: 'Saneamiento Físico Legal',
      description: 'Proceso para regularizar la descripción física y legal de una propiedad. Aplicamos los procedimientos regulados en la normativa específica como las Leyes N° 28294, 27151, 27333, 29090, 29151, entre otras, para garantizar el cumplimiento completo de los requisitos legales y administrativos necesarios para el saneamiento predial.',
    },
    {
      id: 6,
      icon: Crosshair,
      image: img5, // Reuse placeholder
      title: 'Colocación Puntos Geodésicos',
      description: 'Colocación de puntos geodésicos utilizados para realizar mediciones geográficas. Estos pueden ser certificados por el Instituto Geográfico Nacional (IGN) o sin certificación, conforme a la Norma Técnica Geodésica.',
    },
  ];

  return (
    <section id="servicios" className="relative bg-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-gray-100">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="h-0.5 w-6 bg-yellow-500"></div>
              <span className="text-yellow-600 font-bold uppercase tracking-widest text-xs">Somos Expertos</span>
            </div>
            <h2 className="text-3xl font-bold text-navy tracking-tight">
              Soluciones Integrales
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group flex flex-col sm:flex-row bg-white rounded-lg overflow-hidden shadow-none border border-slate-200 hover:border-yellow-500/50 transition-all duration-300"
              >
                {/* Image Side */}
                <div className="sm:w-1/3 relative h-48 sm:h-auto overflow-hidden shrink-0">
                  <div className="absolute inset-0 bg-navy/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Icon Badge */}
                  <div className="absolute top-3 left-3 z-20 bg-white/95 backdrop-blur-sm p-2 rounded-lg border border-slate-100">
                    <Icon size={20} className="text-yellow-500" />
                  </div>
                </div>

                {/* Content Side */}
                <div className="p-4 flex flex-col justify-center flex-grow">
                  <h3 className="text-lg sm:text-xl font-bold text-navy mb-2 group-hover:text-yellow-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed font-light mb-2 line-clamp-3">
                    {service.description}
                  </p>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-xs font-bold text-navy-dark uppercase tracking-wider group-hover:text-yellow-600 transition-colors cursor-pointer self-start mt-auto"
                  >
                    <span>Más información</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
