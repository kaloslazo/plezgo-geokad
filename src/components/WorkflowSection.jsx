import { ClipboardList, Search, Map as MapIcon, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WorkflowSection() {
  const steps = [
    {
      id: 1,
      icon: ClipboardList,
      title: 'Planificación',
      description: 'Definición de objetivos y análisis preliminar.',
    },
    {
      id: 2,
      icon: Search,
      title: 'Levantamiento',
      description: 'Toma de datos en campo con equipamiento de alta gama.',
    },
    {
      id: 3,
      icon: MapIcon,
      title: 'Procesamiento',
      description: 'Modelado y análisis con software especializado.',
    },
    {
      id: 4,
      icon: CheckCircle,
      title: 'Entrega Final',
      description: 'Resultados validados y listos para su uso.',
    },
  ];

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200" aria-label="Metodología de trabajo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-left mb-12"
        >
          <span className="text-yellow-500 font-bold tracking-widest uppercase text-xs mb-2 block">
            Nuestro Proceso
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-3">
            Metodología de Trabajo
          </h2>
          <p className="text-slate-600 font-light max-w-2xl text-left text-sm sm:text-base">
            Un flujo de trabajo optimizado que garantiza precisión técnica en cada etapa.
          </p>
        </motion.div>

        {/* Timeline Layout - Compact */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 sm:gap-y-12">

          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: step.id * 0.1, duration: 0.5 }}
                className="flex flex-col items-start text-left group"
              >
                {/* Icon Container */}
                <div className="w-16 h-16 bg-white border border-slate-200 rounded-lg flex items-center justify-center mb-5 relative z-10 transition-colors group-hover:border-yellow-500/50">
                  <Icon className="w-7 h-7 text-navy group-hover:text-yellow-600 transition-colors" strokeWidth={1.5} aria-hidden="true" />

                  {/* Number Badge */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 text-navy rounded-full flex items-center justify-center shadow-sm">
                    <span className="text-xs font-bold">{step.id}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-navy mb-2 group-hover:text-yellow-600 transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-500 font-light leading-relaxed">
                  {step.description}
                </p>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
