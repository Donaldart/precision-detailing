import { Helmet } from 'react-helmet-async';
import { Mail, Phone, MapPin, Clock, Send, ShieldCheck, Globe } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      <Helmet>
        <title>Contact Us | Detailing Hub - Premium Auto Care</title>
        <meta name="description" content="Get in touch with Detailing Hub for premium automotive care. Reach out for custom quotes, inquiries, or to book your session." />
      </Helmet>

      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-[1px] w-8 bg-white"></div>
            <span className="text-white/40 font-display font-black text-[10px] uppercase tracking-[0.3em]">Communication</span>
            <div className="h-[1px] w-8 bg-white"></div>
          </div>
          <h1 className="text-5xl md:text-8xl font-display font-black text-white uppercase italic tracking-tighter mb-6 leading-none">
            Absolute <br/><span className="text-white outline-text">Presence</span>
          </h1>
          <p className="text-white/50 max-w-2xl mx-auto font-light italic text-lg leading-relaxed">
            Direct communication for enthusiasts. Our specialists are ready to archive your next project with absolute precision.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info Side */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white/5 p-10 rounded-none border border-white/10 shadow-2xl relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 opacity-5 group-hover:rotate-12 transition-transform duration-700">
                <Globe size={200} />
              </div>
              <h3 className="text-2xl font-display font-black text-white mb-8 uppercase italic tracking-tight">The Channel</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[9px] font-display font-black text-white/30 uppercase tracking-[0.3em] mb-1">Direct Line</p>
                    <p className="text-lg font-display font-black text-white tracking-tighter uppercase">(555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[9px] font-display font-black text-white/30 uppercase tracking-[0.3em] mb-1">Digital Mail</p>
                    <p className="text-lg font-display font-black text-white tracking-tighter uppercase">hello@detailinghub.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[9px] font-display font-black text-white/30 uppercase tracking-[0.3em] mb-1">HQ / Operation</p>
                    <p className="text-lg font-display font-black text-white tracking-tighter uppercase text-sm font-light italic">Phoenix & Scottsdale Metro</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-10 border-t border-white/5 flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-display font-black text-white/30 uppercase tracking-[0.3em]">Status</p>
                  <p className="text-xs font-display font-black text-white uppercase tracking-widest">Active Mon - Sat</p>
                </div>
                <div className="flex items-center gap-2 text-white/50 text-[9px] font-display font-black uppercase tracking-[0.3em]">
                  <ShieldCheck size={14} /> Full Shield
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-3">
            <div className="bg-black p-10 md:p-14 rounded-none border border-white/10 shadow-2xl">
              <h3 className="text-3xl font-display font-black text-white uppercase italic mb-10 tracking-tighter underline underline-offset-8 decoration-white/20">The Inquiry</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] font-display font-black text-white/30 uppercase tracking-[0.3em] ml-4">Identity</label>
                    <input 
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-none p-5 text-white placeholder:text-white/20 focus:border-white focus:outline-none transition-all font-light italic" 
                      placeholder="Enter Full Name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-display font-black text-white/30 uppercase tracking-[0.3em] ml-4">Channel</label>
                    <input 
                      type="email" 
                      className="w-full bg-white/5 border border-white/10 rounded-none p-5 text-white placeholder:text-white/20 focus:border-white focus:outline-none transition-all font-light italic" 
                      placeholder="Enter Email Address"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-display font-black text-white/30 uppercase tracking-[0.3em] ml-4">Subject Matter</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-none p-5 text-white focus:border-white focus:outline-none transition-all font-light italic appearance-none">
                    <option className="bg-black">SELECT COLLECTION</option>
                    <option className="bg-black text-white uppercase">Luxury Sedan / Coupe</option>
                    <option className="bg-black text-white uppercase">SUV / Heavy Duty</option>
                    <option className="bg-black text-white uppercase">Exotic / Performance</option>
                    <option className="bg-black text-white uppercase">Vintage Restoration</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-display font-black text-white/30 uppercase tracking-[0.3em] ml-4">The Brief</label>
                  <textarea 
                    rows="4" 
                    className="w-full bg-white/5 border border-white/10 rounded-none p-5 text-white placeholder:text-white/20 focus:border-white focus:outline-none transition-all font-light italic"
                    placeholder="Describe your requirements..."
                  ></textarea>
                </div>

                <button className="bg-white text-black w-full py-6 rounded-full font-display font-black uppercase tracking-[0.3em] shadow-xl hover:bg-black hover:text-white border border-white transition-all flex items-center justify-center gap-3">
                  Initiate Transmission <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
