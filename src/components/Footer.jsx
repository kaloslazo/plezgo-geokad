import { Phone, MapPin, Mail, Facebook, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-navy-dark text-white pt-12 md:pt-20 pb-10 px-4 sm:px-6 lg:px-8 border-t border-white/5 font-sans relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] pointer-events-none -mr-40 -mt-40"></div>

      <div className="max-w-7xl mx-auto md:px-6 lg:px-8 px-4 relative z-10 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 lg:gap-8 mb-12 md:mb-16">

          {/* Brand Column */}
          <div className="flex flex-col items-start space-y-6">
            <div className="flex flex-col items-start">
              <h3 className="text-3xl font-bold tracking-tighter text-white mb-2">GEOKAD</h3>
              <div className="h-1 w-12 bg-yellow-500 rounded-full"></div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed font-light max-w-xs md:mx-0">
              Soluciones territoriales de precisión. Integramos tecnología topográfica y normativa legal para garantizar el éxito de su proyecto en todo el Perú.
            </p>
            <div className="flex gap-4 justify-start">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Instagram, label: "Instagram" }
              ].map(({ Icon, label }, i) => (
                <a key={i} href="#" aria-label={`Visitar nuestro perfil de ${label}`} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-yellow-500 hover:text-navy transition-all duration-300 border border-white/10 group">
                  <Icon size={18} className="text-slate-400 group-hover:text-navy transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div className="flex flex-col items-start">
            <h4 className="font-bold text-white text-lg mb-6 relative inline-block">
              Servicios Especializados
              <span className="absolute -bottom-2 md:left-0 md:translate-x-0 w-8 h-0.5 bg-yellow-500/50 rounded-full md:hidden"></span>
            </h4>
            <ul className="space-y-4 w-full">
              {['Topografía de Precisión', 'Geodesia Satelital', 'Fotogrametría con Drones', 'Saneamiento Físico Legal', 'Catastro Urbano y Rural'].map((item) => (
                <li key={item} className="flex justify-start">
                  <a href="#servicios" className="text-sm text-slate-400 hover:text-yellow-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-yellow-500 transition-colors"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column */}
          <div className="flex flex-col items-start">
            <h4 className="font-bold text-white text-lg mb-6 relative inline-block">
              Enlaces de Interés
              <span className="absolute -bottom-2 md:left-0 md:translate-x-0 w-8 h-0.5 bg-yellow-500/50 rounded-full md:hidden"></span>
            </h4>
            <ul className="space-y-4 w-full">
              {[
                { name: 'Nosotros', href: '#nosotros' },
                { name: 'Portafolio de Proyectos', href: '#' },
                { name: 'Certificaciones', href: '#' },
                { name: 'Contacto & Cotizaciones', href: '#contacto' },
              ].map((link) => (
                <li key={link.name} className="flex justify-start">
                  <a href={link.href} className="text-sm text-slate-400 hover:text-yellow-400 transition-colors inline-flex items-center gap-1 group">
                    {link.name}
                    <ArrowUpRight size={12} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col items-start">
            <h4 className="font-bold text-white text-lg mb-6 relative inline-block">
              Información de Contacto
              <span className="absolute -bottom-2 md:left-0 md:translate-x-0 w-8 h-0.5 bg-yellow-500/50 rounded-full md:hidden"></span>
            </h4>
            <div className="space-y-5 w-full max-w-xs md:mx-0">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-3 md:gap-4 group text-left">
                <div className="p-2 bg-white/5 rounded-md border border-white/10 group-hover:border-yellow-500/30 transition-colors shrink-0">
                  <MapPin className="w-5 h-5 text-yellow-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Oficina Central</p>
                  <p className="text-sm text-slate-400 font-light leading-relaxed">
                    Av. Arequipa Nro. 2441 Int. 317,<br className="hidden md:block" /> Lince, Lima - Perú
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-3 md:gap-4 group text-left">
                <div className="p-2 bg-white/5 rounded-md border border-white/10 group-hover:border-yellow-500/30 transition-colors shrink-0">
                  <Phone className="w-5 h-5 text-yellow-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Teléfono & WhatsApp</p>
                  <p className="text-sm text-slate-400 font-light">
                    (+51) 941 975 832
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-3 md:gap-4 group text-left">
                <div className="p-2 bg-white/5 rounded-md border border-white/10 group-hover:border-yellow-500/30 transition-colors shrink-0">
                  <Mail className="w-5 h-5 text-yellow-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Correo Electrónico</p>
                  <p className="text-sm text-slate-400 font-light break-all sm:break-normal">
                    elazo@geokad.com
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-left">
          <p className="text-xs text-slate-500">
            © {currentYear} Geokad Territory Solutions. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap justify-start md:justify-end gap-x-6 gap-y-2">
            <a href="#" className="text-xs text-slate-500 hover:text-yellow-400 transition-colors">Términos y Condiciones</a>
            <a href="#" className="text-xs text-slate-500 hover:text-yellow-400 transition-colors">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
