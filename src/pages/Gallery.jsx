import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck, ArrowRight, Sparkles, Shield } from 'lucide-react';

const Gallery = () => {
  const projects = [
    {
      title: 'Porsche 911 GT3',
      category: 'Ceramic Pro Gold',
      desc: 'Full multi-stage correction followed by 9H ceramic shield.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGdVjeV4DGJ23AaOobr0wwpbUroHTZLBRqrul6TsSZ29n3ETx6m_07ndIWwPVAIWlb3MNyEdvpE_D0sdPMDXFFMQaIM1TMZBPbeRzQewgBeS5fiNJGeA0mHohtrW-I8YywWiQ5omCH8ijPALSgZo0jNXmdudG7Nw1kcVSiS1nqGOd8Z0G2oN0_PFQOgujwcmAREfCP-yE_WghZoRNj6TkEy50jtmtpa8lkmNyBa7xZkYdVSiLnnaSrrRTF5UPrbfyt51oh8fbpC2o'
    },
    {
      title: 'BMW M4 Competition',
      category: 'Paint Restoration',
      desc: 'Removing swirl marks and restoring factory gloss levels.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8jyBMl1O7mtkL91T-dyJl4xTrKiEeZQgD5uYWV4LdiQJ4athRIRDliB8MLx5FKX-ARVvyRVH_xJG7SKNV0INGnor3I0bT2HbEPuTrSU28A5COgkgbg7WfA4L0qeAzkZdR9sZZkaU1swHomPju9e4WsFAFl8pC22xyo3dKlTv0B0-gnyqZEL3cTPHq3_rqik0Rg0nTF5l6WS42ChOMRsrI1jFnHARKd0yIbj8xtqKuHtqe6gqrF4sZ7ux_8N8AFXGOsZ9eACSt2UM'
    },
    {
      title: 'Mercedes S-Class',
      category: 'Surface Protection',
      desc: 'Hydrophobic coating applied for effortless maintenance.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5uXoCQEY-E4LbpScRTCI6NoehybKW44fHfSk5M1NC7aZHhR6WBDG7D62T-m5_zHZYzlq1zxfpi3D6uok_v30_zT_SVbjgxTUB0-muL1YvnHuCeusQrZVu5LFNd1m2w_5npmzZ6949yR6ZZlKVtjNu8BoImDtb14jVPSR9_l9ZjzjUfkPJc7hTo3H3po2-jDfxFc6pgXGQNsWBzi60fEKsg3syk5zJQy9UvKRh5GghsDakFrIoDLfw1xBPCSqxIMmJqaKcAFkYu1g'
    }
  ];

  const reviews = [
    {
      name: 'James Donovan',
      initials: 'JD',
      date: '2 weeks ago',
      text: '"The level of detail is insane. My car looks better than the day I picked it up from the showroom. The ceramic coating makes washing so much easier."',
    },
    {
      name: 'Sarah Richards',
      initials: 'SR',
      date: '1 month ago',
      text: '"Highly professional service. They walked me through the paint correction process and the results speak for themselves. 10/10 would recommend!"',
    },
    {
      name: 'Marcus Lee',
      initials: 'ML',
      date: '3 days ago',
      text: '"The best detailing shop in the city. Their attention to detail on the interior is just as impressive as the exterior finish. Truly premium care."',
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen">
      <Helmet>
        <title>Gallery | Detailing Hub - Premium Auto Care</title>
        <meta name="description" content="Witness the art of refinement. Showcasing the pinnacle of paint correction and ceramic protection projects." />
      </Helmet>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-black/70 z-10"></div>
          <div 
            className="absolute inset-0 bg-cover bg-center grayscale brightness-50" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC7N-WCbeYKROaNPqSXEU8Yq06CG61d0QJ90dQWsz64g3y-NgbJhZDKYYo927fuZsJ5opZM0a4pGNRwgqYc3D4vRKOF-WtIRSL83bhw86stKo8Aw2Gw82b-bMfpAiea2fbi_56BBmtVzvd5nxOSgxBXicFx7o6GBRrqvC0LhKUx5WMlvX1kTJNhobqRggB0FCgttXF-6eZLkHLczEpWTeOq6ee_4-3IACtuabh6OI_n9FdOJ2dyyPeV6qSzffkKI29YI-ljEwoTT2w')" }}
          ></div>
          <div className="relative z-20 text-center px-4">
            <h1 className="text-5xl md:text-8xl font-display font-black mb-4 tracking-tighter uppercase italic text-white leading-none">
              Modern <br/><span className="text-white outline-text">Refinement</span>
            </h1>
            <p className="text-sm md:text-base text-white/50 max-w-2xl mx-auto font-bold uppercase tracking-[0.3em] italic">
              Archiving the pinnacle of paint correction & protection.
            </p>
          </div>
        </section>

        {/* Filter Tabs */}
        <div className="max-w-[1400px] mx-auto px-6 lg:px-20 -mt-8 relative z-30">
          <div className="bg-black p-1 rounded-full border border-white/10 flex flex-wrap gap-2 shadow-2xl backdrop-blur-md">
            <button className="bg-white text-black px-8 py-3 rounded-full text-[10px] font-display font-black uppercase tracking-widest hover:bg-black hover:text-white border border-white transition-all">All Work</button>
            <button className="hover:bg-white/10 text-white/50 hover:text-white px-8 py-3 rounded-full text-[10px] font-display font-black uppercase tracking-widest transition-all">Correction</button>
            <button className="hover:bg-white/10 text-white/50 hover:text-white px-8 py-3 rounded-full text-[10px] font-display font-black uppercase tracking-widest transition-all">Protection</button>
            <button className="hover:bg-white/10 text-white/50 hover:text-white px-8 py-3 rounded-full text-[10px] font-display font-black uppercase tracking-widest transition-all">Interior</button>
          </div>
        </div>

        {/* Gallery Grid */}
        <section className="max-w-[1400px] mx-auto px-6 lg:px-20 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-none bg-black border border-white/10">
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img src={project.img} alt={project.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale opacity-60 group-hover:opacity-100" />
                  <div className="absolute top-4 left-4 bg-white text-black px-3 py-1 rounded-none text-[10px] font-display font-black uppercase tracking-widest">Detail</div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                  <span className="text-[10px] font-display font-black text-white/60 uppercase tracking-widest mb-2 border-l-2 border-white pl-2">{project.category}</span>
                  <h3 className="text-2xl font-display font-black text-white uppercase italic tracking-tighter">{project.title}</h3>
                  <p className="text-sm text-white/50 mt-2 font-light italic">{project.desc}</p>
                </div>
              </div>
            ))}

            {/* Featured Comparison */}
            <div className="md:col-span-2 relative h-[500px] overflow-hidden rounded-none group border border-white/10">
              <div className="absolute inset-0 grid grid-cols-2">
                <div className="h-full w-full overflow-hidden border-r border-white/20 relative">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBF65HxR2n3Df8xeu1kVS4HW2xvjov8Wi3DKTL9XOEuKYSll_IdXFCJaNj_EG4ZuyWaplLR5EYX6TyjGGB7i3UQAUuuTS1emykDZMlbOO4xa3AVnBkUmnKrCb31x6TVK5pUiD6UiiuGa47VSFq79EvTooftaQb6mGWO3tNm6GST5LcInzeaa1t2Vf6LNt2gR9UWd5i5N_GxzIEO3eCLMZk3A0B78eCbonNC63I7Wccu-FhZDCCYBvkkk20nD7QZ_CctB8Lj1dlfDas" 
                    alt="Dull car paint before" 
                    className="h-full w-full object-cover grayscale brightness-50" 
                  />
                  <div className="absolute top-4 left-4 bg-black text-white/40 px-4 py-1 rounded-none text-[10px] font-display font-black uppercase tracking-widest border border-white/5">Raw</div>
                </div>
                <div className="h-full w-full overflow-hidden relative">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1I80qC4eGLPstu2PZZNBWSE9pBRQkm9q6UkRhGRvGq9Cwtor1iQBzBz6dZ_IYUuB5GA7JPhNqcxWzq5gGUHgbU0puTojuiRjM7LB0iTsctEggZNIO26MUcCVjMuWfRJEt9k_waW4FV5arr561-dtwd1G0uwaXVt-Kswkn2k9gZBhnjQEaGQupKxfYwib9D3LihHpMwuUaaY5ba2kOdiQ-AuNVjvMpWTKncNgRhtN8VgSo0ajn8kdaT2AwbMWfGpEE-0fk" 
                    alt="Shiny car paint after" 
                    className="h-full w-full object-cover grayscale" 
                  />
                  <div className="absolute top-4 right-4 bg-white text-black px-4 py-1 rounded-none text-[10px] font-display font-black uppercase tracking-widest">Restored</div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-black to-transparent pointer-events-none">
                <h4 className="text-3xl font-display font-black uppercase italic tracking-tighter text-white">Surface Correction</h4>
                <p className="text-white/40 mt-2 font-light italic text-sm tracking-widest">95% DEFECT ELIMINATION ARCHIVE.</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-none bg-black border border-white/10">
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYXtQJBlM5Gw9Zbp86ztbwPE6M6sWkWJOzZCrdH-Wu7BNslrFNwyrr4eqmkqsuc2oPctHeLyBJ6_9wGvpQ8xYd-k-UAXlixOGs6kNbSzOnWQpfyWOi3aQ4lZmtG5mO0tlRqBbUUhPEjS6_Ri5OrhnvKqlIkSDg2L-iRhLAx2umE07cbbalG97iNNZQJzjOZvRT983iMYMp_VXXURR-fFaob7WyskKImV7JiK1Hv0NXG8hfH0yCA0hHlICLSYDY4YvCHW5HW_A0yUc" 
                  alt="Ferrari 488 Pista" 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale opacity-60 group-hover:opacity-100" 
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                <span className="text-[10px] font-display font-black text-white/60 uppercase tracking-widest mb-2 border-l-2 border-white pl-2">Vibrant Shield</span>
                <h3 className="text-2xl font-display font-black text-white uppercase italic tracking-tighter">Exotic Protection</h3>
                <p className="text-sm text-white/50 mt-2 font-light italic">Permanent sacrificial barrier application.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="bg-white/5 py-20 border-y border-white/10 backdrop-blur-md">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-20">
            <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-white">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="white" />)}
                  </div>
                  <span className="text-[10px] font-display font-black uppercase tracking-[0.3em] text-white">The Verified Record</span>
                </div>
                <h2 className="text-5xl font-display font-black uppercase italic tracking-tighter text-white leading-none">The <span className="outline-text text-white">Archive</span></h2>
              </div>
              <a href="#" className="flex items-center gap-2 text-white/50 hover:text-white font-display font-black uppercase text-[10px] tracking-[0.2em] border-b border-white/10 pb-1 transition-all">
                The Public Log <ArrowRight size={12} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((review, ridx) => (
                <div key={ridx} className="bg-black p-8 rounded-none border border-white/10 flex flex-col gap-4 group hover:border-white transition-all">
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-full bg-white flex items-center justify-center font-display font-black text-black text-xs">{review.initials}</div>
                    <div>
                      <h4 className="font-display font-black text-xs text-white uppercase tracking-widest">{review.name}</h4>
                      <p className="text-[9px] text-white/30 uppercase tracking-[0.2em] font-bold">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex text-white scale-75 origin-left">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="white" />)}
                  </div>
                  <p className="text-sm leading-relaxed text-white/50 font-light italic">{review.text}</p>
                  <div className="mt-auto flex items-center gap-1 text-[9px] text-white/30 font-display font-black uppercase tracking-[0.3em]">
                    <ShieldCheck size={12} /> Verified Identity
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 text-center px-4 bg-black">
          <h2 className="text-5xl md:text-7xl font-display font-black uppercase italic tracking-tighter mb-8 text-white leading-none">
            Join the <span className="outline-text text-white">Archive</span>
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/book" className="bg-white text-black px-12 py-5 rounded-full font-display font-black uppercase tracking-[0.2em] hover:bg-black hover:text-white border border-white transition-all text-center">Secure Session</Link>
            <Link to="/contact" className="bg-black text-white border border-white/20 hover:border-white px-12 py-5 rounded-full font-display font-black uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all text-center">Inquiry</Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Gallery;
