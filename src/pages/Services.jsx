import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, ArrowRight, Wand2, Timer } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Interior Detail',
      price: '$179+',
      duration: 'Comprehensive clean',
      desc: 'Comprehensive deep clean of all surfaces. Steam cleaning, leather conditioning, stain removal, and high-suction vacuuming for a showroom-fresh cabin.',
      features: ['Antibacterial Steaming', 'Leather Feeding', 'Headliner Spot Clean'],
      icon: <Sparkles className="text-accent" size={24} />,
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHHm4ra59DqCIjuu65q8yMIUYD-T3MWhRM7aijxz0eEuODLgxnuUityPn_lWfqpp0F5nLYsHjMP5i9UShNf8-5LsKC8F54FuUx1sbcp3Kb-pDYt__0O1npY2Sv84F_nQ4XGFg1XK99VzQBglNAMMJelKIJgkm0CUCAqKt_Mn7gwO55ZMllNVOlC7GKPnt2HWHRU81zJSGCmTDKIKOwhIar46tN_IvjQttUPKBM5fZtbjpyGglcUooq0_mc75k8_uUJyn62MHAejb8'
    },
    {
      title: 'Exterior Detail',
      price: '$149+',
      duration: 'Three-stage decontamination',
      desc: 'Three-stage decontamination process including high-pressure wash, clay bar treatment, and premium carnauba wax protection for brilliant gloss.',
      features: ['Iron Decontamination', 'Wheel & Arches Detail', 'Hand Polish Finish'],
      icon: <Wand2 className="text-accent" size={24} />,
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAD5d3eXwDXWv_uw9CXR0leF5078IsLxYbkhVzGWWIIg3SNsFlQn9NW9JPeqRpvxUNzPuvvd5Utsj6Ft0ZW_rphCuvHWiaeCvjv3y5FIDjfv9uLidVDL3Gl6BCQ8N8VDh0nIapOoED_L7aBlKOT1WF0rfRygAGI84VN_mSHG_OvDvylwihZp5sVIANk59TY_uFqqCxKmAxG3VJyI18-pK_UC_LJTI3M8a6BAoD_h8UlNE1XyDRadDRMGqkJxr-S5Fy55iqtWLGsSAM'
    },
    {
      title: 'Full Detail',
      price: '$299+',
      duration: 'Total transformation',
      badge: 'Most Popular',
      highlight: true,
      desc: 'The ultimate restoration. Combining our interior and exterior packages plus engine bay cleaning and tire dressing for a total vehicle transformation.',
      features: ['Engine Bay Detail', 'Odor Neutralization', 'Ceramic Sealant'],
      icon: <ShieldCheck className="text-accent" size={24} />,
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNVSO1Sd4lmz_iRSciOY_HFmmETabaP_XYAixAMhGrqpRJaGmWjne19kK0Re_FeTqZnFKIUygmAxQSwVo0U58jFAUhQnigHBydQpxF3tXoB0E5ehxM291tfKUg7oIp81R1DUxJ0MDd9zGVVILzJVVZN-6tntM0RBRRcrkUZOemHfbf1PpR7gxEnt47ow3CibKg8Ycrtfl4zmUEs-4L7h7ISp5-Iut2RIqYgefUxYA38h6Y4nW2omDrJ2Ud9YJlrwO19t2cGNqq2jk'
    },
    {
      title: 'Ceramic Coating',
      price: 'Quote',
      duration: '9H Protection',
      desc: 'Professional-grade nano-ceramic coating. Creates a permanent sacrificial barrier against UV rays, chemicals, and scratches. Includes paint correction.',
      features: ['3-5 Year Durability', 'Extreme Hydrophobicity', 'Mirror-Like Shine'],
      icon: <ShieldCheck className="text-accent" size={24} />,
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxm6XPxIKMosJryO-bu8Ezvfr4dbzoKdIbqefj_OCH5DuithKFEHDK4QLA1cDazjCCJPm2OA88Dma1eqVuMTUj98fKxg4WOQYuIOtekowRwpPsQY4JbXSd49iW63OesBKqETB6EseB_hpS15kACRLbt48N2QRSGrDGO-IfptqKcbacy3UouFIfCT5tgFeAxKhk1Mq828__ObZAHuc5-K84iaHnQPGnk2oHpdGwvH-tCcDpTwOXMooM726MCIVs2HwPXDxAySDsRLw'
    }
  ];

  const addons = [
    { title: 'Headlight Restoration', price: 'From $80 per set', icon: <Sparkles className="text-accent" size={20} /> },
    { title: 'Ozone Odor Treatment', price: 'Starting at $60', icon: <Timer className="text-accent" size={20} /> },
    { title: 'Pet Hair Removal', price: 'Starting at $50', icon: <Timer className="text-accent" size={20} /> },
    { title: 'Convertible Top Care', price: 'Starting at $120', icon: <ShieldCheck className="text-accent" size={20} /> },
  ];

  return (
    <div className="bg-black text-white min-h-screen">
      <Helmet>
        <title>Services | Detailing Hub Premium Automotive Care</title>
        <meta name="description" content="Explore our premium detailing packages. From interior restoration to ceramic coatings, we provide elite care for your vehicle." />
      </Helmet>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Header section */}
        <section className="relative mb-20 overflow-hidden group">
          <div 
            className="aspect-[21/9] w-full bg-cover bg-center relative flex flex-col justify-center p-12 transition-transform duration-700 group-hover:scale-105" 
            style={{ 
              backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.9), rgba(0,0,0,0.2)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuDaplFklFJBU2mQKC40lT3TjAfGg53W6gaQg_n2OeUvQCMbsJXfw_GY2M9_y81fLwqPn-7bAOuC1133D8SjO5cMCVjCMvopkLCcPF433cbMkzmxIRAz0FId5ioMr-7fqDP-Cb0SBBUDOyGhcBu2DxWDmdJYixc14TS9_qmJAOB8ApjjJ7CtkgS66uqbYWaJpB8Wg-UvNpCPWnk8YgatkDeG6zwH57nnHeXjRZbtVFqQbBHGyXDDcLk5ayfzDq_PYpELqXKu5_-tKe8')`
            }}
          >
            <div className="relative z-10">
              <span className="text-white/60 font-display font-black tracking-[0.3em] uppercase mb-4 text-xs block">Automotive Care</span>
              <h1 className="text-5xl md:text-7xl font-display font-black mb-6 leading-tight uppercase italic text-white tracking-tighter">
                Mastering the <br/><span className="text-white italic outline-text">Art of Shine.</span>
              </h1>
              <p className="max-w-xl text-white/50 text-lg font-light leading-relaxed italic">
                Experience a level of clarity you didn't think was possible. Our collections are designed for enthusiasts who demand perfection.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <div className="mb-12">
          <h3 className="text-3xl font-display font-black mb-2 uppercase tracking-tighter text-white">Service Collections</h3>
          <div className="h-[1px] w-20 bg-white mb-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {services.map((service, idx) => (
            <div key={idx} className={`bg-black flex flex-col rounded-none overflow-hidden group border transition-all ${service.highlight ? 'border-white' : 'border-white/10 hover:border-white/30'}`}>
              <div className="h-48 overflow-hidden relative">
                {service.badge && (
                  <div className="absolute top-4 right-4 z-10">
                    <span className="bg-white text-black text-[10px] font-black px-3 py-1 rounded-full uppercase">
                      {service.badge}
                    </span>
                  </div>
                )}
                <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-xl font-display font-black text-white uppercase italic tracking-tight">{service.title}</h4>
                  <span className="text-white font-display font-black">{service.price}</span>
                </div>
                <p className="text-white/50 text-sm leading-relaxed mb-6 flex-1 font-light italic">
                  {service.desc}
                </p>
                <ul className="text-[10px] text-white/40 space-y-2 mb-8 font-bold uppercase tracking-widest">
                  {service.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center gap-2">
                      <div className="size-1 bg-white rounded-full"></div> {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/book" className={`w-full py-3 font-display font-black text-center transition-all text-xs uppercase tracking-[0.2em] ${service.highlight ? 'bg-white text-black rounded-full hover:bg-black hover:text-white border border-white' : 'bg-black border border-white/20 hover:bg-white hover:text-black hover:border-white text-white rounded-full'}`}>
                  Secure Session
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Add-ons Section */}
        <section className="bg-white/5 rounded-none p-10 border border-white/10 backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-display font-black mb-4 uppercase italic tracking-tighter text-white underline underline-offset-8 decoration-white/20">Targeted Treatments</h3>
              <p className="text-white/40 text-sm mb-6 italic font-light">Customize your experience with specialized treatments for your vehicle's specific needs.</p>
              <button className="flex items-center gap-2 text-white/70 hover:text-white font-display font-black uppercase text-[10px] tracking-[0.3em] hover:gap-4 transition-all">
                The Details <ArrowRight size={16} />
              </button>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {addons.map((addon, aidx) => (
                <div key={aidx} className="p-4 rounded-none bg-black border border-white/5 flex items-center gap-4 group hover:border-white transition-all">
                  <div className="p-2 bg-white/5 rounded-none group-hover:bg-white/10 text-white">
                    {addon.icon}
                  </div>
                  <div>
                    <p className="font-display font-black text-sm text-white uppercase tracking-tight">{addon.title}</p>
                    <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">{addon.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Services;
