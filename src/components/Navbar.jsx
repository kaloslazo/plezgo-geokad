import { Menu, X, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const whatsappLink = "https://wa.me/51941975832?text=Hola,%20vengo%20del%20sitio%20web%20de%20Geokad%20y%20quisiera%20m%C3%A1s%20informaci%C3%B3n.";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 py-4 ${(scrolled || mobileMenuOpen)
      ? 'bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm'
      : 'bg-transparent border-b border-white/5'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className={`text-2xl font-bold tracking-tight ${(scrolled || mobileMenuOpen) ? 'text-navy' : 'text-white'}`}>
              GEOKAD
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {['Inicio', 'Servicios', 'Nosotros', 'Contacto'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`text-sm font-medium hover:text-yellow-500 transition-colors ${(scrolled || mobileMenuOpen) ? 'text-slate-600' : 'text-gray-200'}`}
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="hidden md:block">
            <motion.a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 px-5 py-2 bg-yellow-500 text-navy font-bold text-sm rounded-md hover:bg-yellow-400 transition-colors"
            >
              Cotizar Proyecto
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>

          <button
            className={`md:hidden p-1 ${(scrolled || mobileMenuOpen) ? 'text-navy' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú de navegación"}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-t border-gray-100 p-4 md:hidden flex flex-col gap-4 shadow-xl">
          {['Inicio', 'Servicios', 'Nosotros', 'Contacto'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block text-slate-600 hover:text-yellow-600 font-medium py-2 border-b border-gray-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.95 }}
            className="w-full mt-2 px-5 py-3 bg-yellow-500 text-navy font-bold rounded-md hover:bg-yellow-400 transition-colors flex justify-center"
          >
            Cotizar Proyecto
          </motion.a>
        </div>
      )}
    </nav>
  );
}