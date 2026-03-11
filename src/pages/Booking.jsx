import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Check, ChevronLeft, ChevronRight, User, MapPin, Star, ShieldCheck, Car, Calendar, Clock, CreditCard } from 'lucide-react';

const Booking = () => {
  const [selectedService, setSelectedService] = useState('Full Detail');
  const [selectedDate, setSelectedDate] = useState(15);
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  
  const services = [
    { title: 'Interior Detail', price: 179, desc: 'Deep restoration of all cabin surfaces.' },
    { title: 'Exterior Detail', price: 149, desc: 'Three-stage decontamination & wax.' },
    { title: 'Full Detail', price: 299, desc: 'Complete restoration of the entire vehicle.' },
    { title: 'Ceramic Coating', price: 999, desc: 'Long-term 9H nano-ceramic protection.' }
  ];

  const currentService = services.find(s => s.title === selectedService) || services[2];

  return (
    <div className="bg-black text-white min-h-screen">
      <Helmet>
        <title>Book Session | Detailing Hub Absolute</title>
        <meta name="description" content="Secure your session for elite automotive care. Select your package, date, and experience the art of detailing." />
      </Helmet>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Main Booking Flow */}
          <div className="flex-1 space-y-12 w-full">
            <div>
              <h1 className="text-4xl md:text-8xl font-display font-black text-white uppercase italic tracking-tighter mb-4 leading-none">
                Secure <br/><span className="text-white outline-text">Session</span>
              </h1>
              <p className="text-white/40 font-light italic mb-10 tracking-widest uppercase text-xs">ARCHIVING YOUR AUTOMOTIVE RESTORATION.</p>
            </div>

            {/* Step 1: Select Service */}
            <section className="bg-white/5 rounded-none p-8 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="size-10 rounded-none bg-white flex items-center justify-center font-display font-black text-black">01</div>
                <h2 className="text-2xl font-display font-black text-white uppercase italic tracking-tighter">Collection</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((s, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => setSelectedService(s.title)}
                    className={`p-6 rounded-none border transition-all cursor-pointer group ${selectedService === s.title ? 'border-white bg-white/10' : 'border-white/5 hover:border-white/20'}`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-display font-black text-sm text-white uppercase tracking-tight">{s.title}</h3>
                      <span className="text-white font-display font-black text-sm">${s.price}</span>
                    </div>
                    <p className="text-xs text-white/40 font-light italic">{s.desc}</p>
                    {selectedService === s.title && (
                      <div className="mt-4 flex items-center gap-2 text-[9px] font-display font-black text-white uppercase tracking-[0.3em]">
                        <Check size={12} /> Active Selection
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Step 2: Date & Time */}
            <section className="bg-white/5 rounded-none p-8 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="size-10 rounded-none border border-white/20 flex items-center justify-center font-display font-black text-white/40">02</div>
                <h2 className="text-2xl font-display font-black text-white uppercase italic tracking-tighter">Schedule</h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-display font-black text-xs uppercase tracking-widest text-white">October 2026</h4>
                    <div className="flex gap-2">
                       <button className="p-2 border border-white/5 text-white/30 hover:text-white"><ChevronLeft size={16} /></button>
                       <button className="p-2 border border-white/5 text-white/30 hover:text-white"><ChevronRight size={16} /></button>
                    </div>
                  </div>
                  <div className="grid grid-cols-7 gap-2 text-center text-[9px] font-display font-black text-white/20 uppercase tracking-widest">
                    {['S','M','T','W','T','F','S'].map((d, i) => <div key={`${d}-${i}`}>{d}</div>)}
                    {[...Array(31)].map((_, i) => (
                      <div 
                        key={i} 
                        onClick={() => setSelectedDate(i + 1)}
                        className={`p-2 rounded-full text-xs transition-all cursor-pointer flex items-center justify-center aspect-square ${selectedDate === i + 1 ? 'bg-white text-black font-black' : 'hover:bg-white/5 text-white/40'}`}
                      >
                        {i + 1}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="font-display font-black text-xs uppercase tracking-widest text-white mb-4 flex items-center gap-2">
                    <Clock size={16} /> Time Records
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {['08:00 AM', '11:00 AM', '02:00 PM', '04:30 PM'].map((t, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => setSelectedTime(t)}
                        className={`py-4 rounded-full border text-[10px] font-display font-black transition-all uppercase tracking-widest ${selectedTime === t ? 'border-white bg-white/10 text-white' : 'border-white/5 text-white/30 hover:border-white/20'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Step 3: Vehicle Info */}
            <section className="bg-white/5 rounded-none p-8 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="size-10 rounded-none border border-white/20 flex items-center justify-center font-display font-black text-white/40">03</div>
                <h2 className="text-2xl font-display font-black text-white uppercase italic tracking-tighter">Identity</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[9px] font-display font-black text-white/30 uppercase tracking-[0.3em] ml-4">Vehicle Specification</label>
                  <input 
                    type="text" 
                    placeholder="Make & Model" 
                    className="w-full bg-black border border-white/10 rounded-none p-5 text-white placeholder:text-white/20 focus:border-white focus:outline-none transition-all font-light italic"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-display font-black text-white/30 uppercase tracking-[0.3em] ml-4">Primary Color</label>
                  <input 
                    type="text" 
                    placeholder="Finish Type" 
                    className="w-full bg-black border border-white/10 rounded-none p-5 text-white placeholder:text-white/20 focus:border-white focus:outline-none transition-all font-light italic"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[9px] font-display font-black text-white/30 uppercase tracking-[0.3em] ml-4">Project Brief</label>
                  <textarea 
                    rows="3" 
                    placeholder="Describe focus areas..." 
                    className="w-full bg-black border border-white/10 rounded-none p-5 text-white placeholder:text-white/20 focus:border-white focus:outline-none transition-all font-light italic"
                  ></textarea>
                </div>
              </div>
            </section>
          </div>

          {/* Checkout UI */}
          <aside className="w-full md:w-[420px] sticky top-24">
            <div className="bg-black p-10 rounded-none border border-white/10 shadow-2xl space-y-8">
              <h3 className="text-2xl font-display font-black text-white mb-6 uppercase italic tracking-tighter underline underline-offset-8 decoration-white/20">The Record</h3>
              
              <div className="space-y-6">
                <div className="flex justify-between items-center group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                      <ShieldCheck size={18} />
                    </div>
                    <span className="text-xs font-display font-black text-white/60 uppercase tracking-widest">{selectedService}</span>
                  </div>
                  <span className="font-display font-black text-white text-sm">${currentService.price}.00</span>
                </div>

                <div className="flex justify-between items-center group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                      <Calendar size={18} />
                    </div>
                    <span className="text-xs font-display font-black text-white/60 uppercase tracking-widest">Oct {selectedDate}, 2026</span>
                  </div>
                  <span className="font-display font-black text-white text-sm italic">{selectedTime}</span>
                </div>
              </div>

              <div className="pt-8 border-t border-white/5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-white/30 text-[10px] uppercase tracking-[0.3em] font-display font-black">Archive Total</span>
                  <span className="text-3xl font-display font-black text-white italic tracking-tighter">${currentService.price}.00</span>
                </div>
                <p className="text-[9px] text-white/20 uppercase tracking-[0.2em] text-center italic font-bold">VALUATION UPDATED IN REAL-TIME.</p>
              </div>

              <button 
                onClick={() => alert(`Inquiry Recorded: ${selectedService} for Oct ${selectedDate} at ${selectedTime}`)}
                className="bg-white text-black w-full py-6 rounded-full font-display font-black uppercase tracking-[0.3em] shadow-xl hover:bg-black hover:text-white border border-white transition-all flex items-center justify-center gap-3"
              >
                COMMIT RECORD <CreditCard size={18} />
              </button>

              <div className="flex items-center justify-center gap-6 pt-4 opacity-20 grayscale">
                <div className="font-black text-[10px] tracking-widest">VISA</div>
                <div className="font-black text-[10px] tracking-widest">AMEX</div>
                <div className="font-black text-[10px] tracking-widest">PAYPAL</div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Booking;
