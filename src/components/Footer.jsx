import { Share2, Phone, Mail, MapPin, Camera, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8 px-6 lg:px-20 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 flex flex-col gap-6">
            <div className="flex items-center gap-3 group">
              <img 
                src={logo} 
                alt="Detailing Hub Logo" 
                className="h-10 md:h-12 w-10 md:w-12 object-cover rounded-full border-2 border-white transition-all duration-500" 
              />
              <h2 className="text-lg md:text-xl font-display font-black tracking-tighter uppercase text-white italic">
                DETAILING <span className="text-white">HUB</span>
              </h2>
            </div>
            <p className="text-white/50 max-w-sm mb-6 leading-relaxed font-light italic">
              Precision-focused automotive restoration and protection studio. We don't just clean cars; we restore their soul.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                <Camera size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-display font-black uppercase tracking-[0.2em] text-xs mb-6 underline underline-offset-8 decoration-white/20">Quick Links</h4>
            <ul className="space-y-4 text-white/50 text-xs font-bold uppercase tracking-widest">
              <li><Link to="/services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Ceramic Coating</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link to="/book" className="hover:text-white transition-colors">Maintenance Plans</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display font-black uppercase tracking-[0.2em] text-xs mb-6 underline underline-offset-8 decoration-white/20">Contact</h4>
            <ul className="space-y-4 text-white/50 text-xs font-bold uppercase tracking-widest">
              <li className="flex items-center gap-3">
                <MapPin className="text-white" size={16} />
                Phoenix & Scottsdale Metro
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-white" size={16} />
                (555) 123-4567
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-white" size={16} />
                shine@detailinghub.com
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/20 text-[10px] font-black uppercase tracking-[0.3em]">
          <p>© {new Date().getFullYear()} Detailing Hub. All protection reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
