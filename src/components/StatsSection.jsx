import { MapPin, Award, Users, Crosshair } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StatsSection() {
  const stats = [
    {
      id: 1,
      icon: MapPin,
      value: '1023+',
      label: 'Proyectos Realizados',
      sub: 'En todo el Perú'
    },
    {
      id: 2,
      icon: Award,
      value: '31+',
      label: 'Años de Experiencia',
      sub: 'Director Ejecutivo'
    },
    {
      id: 3,
      icon: Users,
      value: '200+',
      label: 'Clientes Satisfechos',
      sub: 'Público y Privado'
    },
    {
      id: 4,
      icon: Crosshair,
      value: '480+',
      label: 'Puntos Geodésicos',
      sub: 'Colocados con precisión'
    },
  ];

  return (
    <section className="bg-white! py-12 border-b border-gray-100 px-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4, ease: "easeOut" }}
                viewport={{ once: true }}
                className="flex justify-center sm:justify-start gap-4 group"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-md border border-yellow-500 bg-yellow-50 shrink-0 transition-colors group-hover:bg-yellow-100">
                  <Icon className="w-6 h-6 text-yellow-500" strokeWidth={2} />
                </div>

                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-yellow-500 leading-none mb-1">
                    {stat.value}
                  </span>
                  <span className="text-sm font-bold text-navy leading-tight">
                    {stat.label}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    {stat.sub}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}