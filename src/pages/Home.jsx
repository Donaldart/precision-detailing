import { Helmet } from 'react-helmet-async';
import { ArrowRight, Star, CheckCircle, TrendingUp, Sparkles, Wind, ShieldCheck, Shield } from 'lucide-react';
import heroGif from '../assets/detailing hub hero.gif';
import heroImgPlaceholder from '../assets/hero.png';
import servicesImg from '../assets/services_preview.png';
import galleryImg from '../assets/gallery_preview.png';
import { Link } from 'react-router-dom';

const Home = () => {
  const services = [
    {
      title: 'Interior Detail',
      price: '$179+',
      desc: 'Comprehensive deep clean of all surfaces. Steam cleaning, leather conditioning, stain removal, and high-suction vacuuming for a showroom-fresh cabin.',
      features: ['Antibacterial Steaming', 'Leather Feeding', 'Headliner Spot Clean'],
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHHm4ra59DqCIjuu65q8yMIUYD-T3MWhRM7aijxz0eEuODLgxnuUityPn_lWfqpp0F5nLYsHjMP5i9UShNf8-5LsKC8F54FuUx1sbcp3Kb-pDYt__0O1npY2Sv84F_nQ4XGFg1XK99VzQBglNAMMJelKIJgkm0CUCAqKt_Mn7gwO55ZMllNVOlC7GKPnt2HWHRU81zJSGCmTDKIKOwhIar46tN_IvjQttUPKBM5fZtbjpyGglcUooq0_mc75k8_uUJyn62MHAejb8'
    },
    {
      title: 'Exterior Detail',
      price: '$149+',
      desc: 'Three-stage decontamination process including high-pressure wash, clay bar treatment, and premium carnauba wax protection for brilliant gloss.',
      features: ['Iron Decontamination', 'Wheel & Arches Detail', 'Hand Polish Finish'],
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAD5d3eXwDXWv_uw9CXR0leF5078IsLxYbkhVzGWWIIg3SNsFlQn9NW9JPeqRpvxUNzPuvvd5Utsj6Ft0ZW_rphCuvHWiaeCvjv3y5FIDjfv9uLidVDL3Gl6BCQ8N8VDh0nIapOoED_L7aBlKOT1WF0rfRygAGI84VN_mSHG_OvDvylwihZp5sVIANk59TY_uFqqCxKmAxG3VJyI18-pK_UC_LJTI3M8a6BAoD_h8UlNE1XyDRadDRMGqkJxr-S5Fy55iqtWLGsSAM'
    },
    {
      title: 'Full Detail',
      price: '$299+',
      badge: 'Most Popular',
      highlight: true,
      desc: 'The ultimate restoration. Combining our interior and exterior packages plus engine bay cleaning and tire dressing for a total vehicle transformation.',
      features: ['Engine Bay Detail', 'Odor Neutralization', 'Ceramic Sealant'],
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNVSO1Sd4lmz_iRSciOY_HFmmETabaP_XYAixAMhGrqpRJaGmWjne19kK0Re_FeTqZnFKIUygmAxQSwVo0U58jFAUhQnigHBydQpxF3tXoB0E5ehxM291tfKUg7oIp81R1DUxJ0MDd9zGVVILzJVVZN-6tntM0RBRRcrkUZOemHfbf1PpR7gxEnt47ow3CibKg8Ycrtfl4zmUEs-4L7h7ISp5-Iut2RIqYgefUxYA38h6Y4nW2omDrJ2Ud9YJlrwO19t2cGNqq2jk'
    },
    {
      title: 'Ceramic Coating',
      price: 'Quote',
      desc: 'Professional-grade nano-ceramic coating. Creates a permanent sacrificial barrier against UV rays, chemicals, and scratches. Includes paint correction.',
      features: ['3-5 Year Durability', 'Extreme Hydrophobicity', 'Mirror-Like Shine'],
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxm6XPxIKMosJryO-bu8Ezvfr4dbzoKdIbqefj_OCH5DuithKFEHDK4QLA1cDazjCCJPm2OA88Dma1eqVuMTUj98fKxg4WOQYuIOtekowRwpPsQY4JbXSd49iW63OesBKqETB6EseB_hpS15kACRLbt48N2QRSGrDGO-IfptqKcbacy3UouFIfCT5tgFeAxKhk1Mq828__ObZAHuc5-K84iaHnQPGnk2oHpdGwvH-tCcDpTwOXMooM726MCIVs2HwPXDxAySDsRLw'
    }
  ];

  return (
    <div className="w-full">
      <Helmet>
        <title>Detailing Hub | Premium Protection & Automotive Care</title>
        <meta name="description" content="Your central hub for premium car protection. Authorized Ceramic Pro dealer specializing in elite ceramic coatings and meticulous paint correction." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img 
            src={heroGif} 
            alt="Premium car detailing transformation" 
            className="w-full h-full object-cover object-center grayscale brightness-50"
            onError={(e) => { e.target.src = heroImgPlaceholder }}
          />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full pb-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 border border-white/20 px-3 py-1 rounded-full mb-6 backdrop-blur-sm">
              <Shield className="text-white" size={14} fill="currentColor" />
              <span className="text-[10px] font-display font-black uppercase tracking-[0.3em] text-white">Authorized Ceramic Pro Dealer</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-black text-white leading-[1.1] mb-6 uppercase italic tracking-tighter">
              Automotive <br/><span className="text-white outline-text">Restoration</span> Studio
            </h1>
            <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed mb-10 max-w-lg italic">
              Unrivaled precision for enthusiasts who demand perfection. We restore the soul of your machine with absolute clarity and protection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/book" className="bg-white text-black px-10 py-4 rounded-full font-display font-black text-base uppercase tracking-widest hover:bg-black hover:text-white border border-white transition-all text-center">
                Book Session
              </Link>
              <Link to="/gallery" className="bg-black text-white border border-white px-10 py-4 rounded-full font-display font-bold text-base uppercase tracking-widest hover:bg-white hover:text-black transition-all backdrop-blur-sm text-center">
                Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-30 -mt-16 max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-none overflow-hidden shadow-2xl backdrop-blur-md">
          <div className="bg-black p-8 flex flex-col items-center text-center">
            <span className="text-white font-display text-4xl font-black mb-1">500+</span>
            <span className="text-white/40 text-[10px] font-display font-bold uppercase tracking-[0.3em]">Cars Detailed</span>
          </div>
          <div className="bg-black p-8 flex flex-col items-center text-center">
            <span className="text-white font-display text-4xl font-black mb-1">10+</span>
            <span className="text-white/40 text-[10px] font-display font-bold uppercase tracking-[0.3em]">Years Experience</span>
          </div>
          <div className="bg-black p-8 flex flex-col items-center text-center">
            <span className="text-white font-display text-4xl font-black mb-1">450+</span>
            <span className="text-white/40 text-[10px] font-display font-bold uppercase tracking-[0.3em]">Elite Reviews</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8 bg-black">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-[1px] w-12 bg-white"></div>
              <span className="text-white/60 font-display font-bold text-xs uppercase tracking-[0.3em]">The Collection</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-black text-white uppercase italic tracking-tighter">Elite Services</h2>
          </div>
          <p className="text-white/50 max-w-sm text-right font-light italic text-sm">
            From deep interior restoration to permanent surface protection, we offer a specialized suite of automotive care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                <ul className="text-[10px] text-white/40 space-y-2 mb-8 font-bold uppercase tracking-widest text-left">
                  {service.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center gap-2">
                      <div className="size-1 bg-white rounded-full"></div> {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/book" className={`w-full py-3 font-display font-black text-center transition-all text-xs uppercase tracking-[0.2em] ${service.highlight ? 'bg-white text-black rounded-full hover:bg-black hover:text-white border border-white' : 'bg-black border border-white/20 hover:border-white hover:bg-white hover:text-black text-white rounded-full'}`}>
                  Secure Session
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="relative bg-white/5 rounded-none overflow-hidden p-10 md:p-20 text-center border border-white/10 backdrop-blur-md">
            <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
              <Shield className="text-white" size={200} fill="currentColor" />
            </div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-6xl font-display font-black text-white mb-6 uppercase italic tracking-tighter">Experience Perfection</h2>
              <p className="text-white/40 text-lg mb-10 font-light italic">
                Join the elite circle of owners who trust Detailing Hub for their vehicle's preservation.
              </p>
              <Link to="/book" className="bg-white text-black px-12 py-5 rounded-full font-display font-black text-lg uppercase tracking-[0.2em] hover:bg-black hover:text-white border border-white transition-all inline-block">
                Secure Session
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
