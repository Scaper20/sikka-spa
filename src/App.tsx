import { motion } from "motion/react";
import { Play, Sparkles, MapPin } from "lucide-react";

export default function App() {
  return (
    <div className="bg-[#FAF6F2] font-sans selection:bg-[#C59074] selection:text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden flex flex-col">
        {/* Navigation */}
        <nav className="flex justify-between items-center px-8 md:px-16 lg:px-24 py-8 z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center gap-3 text-xl font-medium tracking-tight"
        >
          <img 
            src="data:image/jpeg;base64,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" 
            alt="Sikka Spa Logo"
            className="w-10 h-10 object-cover rounded-full"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif tracking-wide text-[#37322F]">Sikka Spa</span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="hidden md:flex items-center gap-10 text-sm font-medium text-[#7C746E]"
        >
          <a href="#" className="text-[#C59074] transition-colors">Home</a>
          <a href="#" className="hover:text-[#C59074] transition-colors">About Us</a>
          <a href="#" className="hover:text-[#C59074] transition-colors">Services</a>
          <a href="#" className="hover:text-[#C59074] transition-colors">Shop</a>
          <a href="#" className="hover:text-[#C59074] transition-colors">Blog</a>
          <a href="#" className="hover:text-[#C59074] transition-colors">Contact</a>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
           className="md:mr-10 lg:mr-24 xl:mr-32"
        >
          {/* Desktop Button */}
          <button className="hidden md:block py-2.5 px-6 border border-[#C59074] text-[#C59074] text-sm font-medium transition-all hover:bg-[#C59074] hover:text-white">
            Appointment
          </button>
          {/* Mobile Menu Icon */}
          <button className="md:hidden p-2 text-[#37322F]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
        </motion.div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row relative z-10 pb-8 lg:pb-0">
        
        {/* Left Content */}
        <div className="w-full lg:w-[45%] relative z-20 flex flex-col justify-center px-8 md:px-16 lg:px-24 pt-12 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <h3 className="text-[#C59074] text-xs font-semibold tracking-[0.2em] uppercase mb-6">
              We Can Help You
            </h3>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-[5.5rem] leading-[1.1] text-[#37322F] mb-8">
              Refreshing Your Beauty Senses
            </h1>
            
            <div className="flex flex-col gap-6 mb-10">
              <div className="flex gap-4 max-w-md">
                <div className="w-1 bg-[#E4D1C3] shrink-0 mt-1 h-12"></div>
                <p className="text-[#7C746E] leading-relaxed text-sm md:text-base">
                  A private lavish urban 𝐒𝐏𝐀 𝐀𝐍𝐃 𝐒𝐀𝐋𝐎𝐍 located in the heart of Abuja.
                </p>
              </div>
              
              <div className="flex items-center gap-2 text-[#7C746E] text-sm md:text-base font-medium max-w-md">
                <MapPin className="w-5 h-5 text-[#C59074]" />
                <span>#23 colorado maitama, Abuja, Nigeria</span>
              </div>
            </div>

            <button className="bg-[#C59074] text-white px-8 md:px-10 py-4 text-sm font-medium transition-transform hover:scale-105 shadow-sm">
              Get Started
            </button>

            {/* Pagination / Slider Indicator */}
            <div className="mt-20 flex items-center gap-4 text-sm font-medium tracking-widest text-[#7C746E]">
              <span className="text-[#D8C7B9]">01</span>
              <span className="text-[#C59074] text-lg -mt-0.5">02</span>
              <span className="text-[#D8C7B9]">/ 03</span>
            </div>
            
            {/* Decorative Element */}
            <svg className="absolute bottom-24 left-64 hidden lg:block opacity-40 text-[#C59074]" width="80" height="40" viewBox="0 0 120 40">
              <path d="M0,35 C30,35 40,5 60,5 C80,5 90,25 120,25" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 6" />
            </svg>
          </motion.div>
        </div>

        {/* Right Content */}
        <div className="hidden lg:flex w-full lg:w-[55%] relative items-end justify-center lg:justify-end mt-12 lg:mt-0 px-8 lg:px-0">
          
          {/* Background Shapes */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute top-0 right-0 w-[80%] h-[120%] bg-[#ECDED2] rounded-l-full -z-10 translate-x-[20%] -translate-y-[10%] pointer-events-none" 
          />
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            className="absolute top-[20%] right-10 w-[70%] h-[90%] bg-[#E4D1C3] rounded-full -z-10 opacity-50 blur-xl pointer-events-none" 
          />
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
            className="absolute bottom-0 right-[15%] w-[40%] h-[40%] bg-white/40 rounded-full -z-10 backdrop-blur-sm pointer-events-none" 
          />

          <motion.div
            initial={{ opacity: 0, rotate: -45 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute top-[20%] right-[10%] z-20 text-[#37322F]"
          >
            <Sparkles className="w-6 h-6 stroke-1 backdrop-blur-sm" />
          </motion.div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="relative z-10 w-full max-w-[600px] xl:max-w-[700px] flex justify-center"
          >
            {/* The image should sit flush with the bottom */}
            <img 
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=80" 
              alt="Woman smiling beautifully" 
              className="w-full object-cover rounded-t-[500px]"
              style={{ maxHeight: 'calc(100vh - 120px)' }}
            />

            {/* Play Button */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="absolute left-[-20px] lg:-left-16 bottom-[15%] cursor-pointer group"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 bg-[#C59074] rounded-full flex items-center justify-center relative shadow-lg">
                <div className="absolute inset-1.5 border border-[#E4D1C3] rounded-full transition-transform group-hover:scale-95" />
                <Play className="w-8 h-8 md:w-10 md:h-10 text-white ml-2" strokeWidth={1} />
              </div>
            </motion.div>
          </motion.div>

        </div>
      </main>

      {/* Background Graphic Lines (Subtle) */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.03]">
        <svg fill="none" viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-black">
           <path d="M0,100 C20,80 80,80 100,0" stroke="currentColor" strokeWidth="0.5" />
           <path d="M20,100 C40,90 90,60 100,20" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>
      </section>

      {/* About Us Section */}
      <section className="py-24 px-8 md:px-16 lg:px-24 bg-white relative z-20 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative"
          >
             <div className="absolute top-[-20px] left-[-20px] w-32 h-32 bg-[#E4D1C3] opacity-30 rounded-full z-0" />
             <div className="absolute bottom-[-30px] right-[-30px] w-48 h-48 border border-[#c59074] opacity-20 rounded-full z-0" />
             <img 
               src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80" 
               alt="Spa massage treatment" 
               className="relative z-10 w-full h-[400px] md:h-[500px] object-cover rounded-t-[200px] rounded-bl-[10px] rounded-br-[10px]"
             />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/2 flex flex-col"
          >
            <h3 className="text-[#C59074] text-xs font-semibold tracking-[0.2em] uppercase mb-4">
              About Sikka Spa
            </h3>
            <h2 className="font-serif text-4xl md:text-5xl text-[#37322F] mb-6 leading-tight">
              An Oasis of Calm in the Heart of the City
            </h2>
            <p className="text-[#7C746E] leading-relaxed mb-6">
              Welcome to Sikka Spa, where luxury meets tranquility. Designed for those who seek brief respites from their daily hustle or immersive pampering sessions, our sanctuary is equipped to elevate your well-being.
            </p>
            <p className="text-[#7C746E] leading-relaxed mb-8">
              We focus on holistic treatments combining ancient traditions with modern techniques. Step into an environment curated to nurture your mind, body, and spirit.
            </p>
            <div>
              <button className="border border-[#37322F] text-[#37322F] px-8 py-3 text-sm font-medium transition-all hover:bg-[#37322F] hover:text-white">
                Learn More About Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-8 md:px-16 lg:px-24 bg-[#FAF6F2]">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <h3 className="text-[#C59074] text-xs font-semibold tracking-[0.2em] uppercase mb-4 text-center">
              Our Services
            </h3>
            <h2 className="font-serif text-4xl md:text-5xl text-[#37322F] mb-16 text-center">
              Discover What We Offer
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full z-10">
            {/* Service 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-8 group transition-all duration-300 hover:bg-[#C59074] hover:-translate-y-2 hover:shadow-xl"
            >
               <div className="w-16 h-16 bg-[#FAF6F2] rounded-full flex items-center justify-center mb-6 text-[#C59074] group-hover:bg-white/20 group-hover:text-white transition-colors duration-300">
                  <Sparkles className="w-6 h-6" />
               </div>
               <h4 className="font-serif text-2xl text-[#37322F] mb-4 group-hover:text-white transition-colors duration-300">Facial Therapy</h4>
               <p className="text-[#7C746E] text-sm leading-relaxed mb-6 group-hover:text-white/80 transition-colors duration-300">
                 Revitalize your skin with our signature facials tailored to your unique skin concerns.
               </p>
               <a href="#" className="uppercase tracking-widest text-xs font-semibold text-[#37322F] border-b border-[#37322F] pb-1 group-hover:text-white group-hover:border-white transition-colors duration-300">
                 Explore
               </a>
            </motion.div>

            {/* Service 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-8 group transition-all duration-300 hover:bg-[#C59074] hover:-translate-y-2 hover:shadow-xl"
            >
               <div className="w-16 h-16 bg-[#FAF6F2] rounded-full flex items-center justify-center mb-6 text-[#C59074] group-hover:bg-white/20 group-hover:text-white transition-colors duration-300">
                  <Sparkles className="w-6 h-6" />
               </div>
               <h4 className="font-serif text-2xl text-[#37322F] mb-4 group-hover:text-white transition-colors duration-300">Body Massage</h4>
               <p className="text-[#7C746E] text-sm leading-relaxed mb-6 group-hover:text-white/80 transition-colors duration-300">
                 Relieve tension and ease muscle ache with therapeutic massages designed for ultimate relaxation.
               </p>
               <a href="#" className="uppercase tracking-widest text-xs font-semibold text-[#37322F] border-b border-[#37322F] pb-1 group-hover:text-white group-hover:border-white transition-colors duration-300">
                 Explore
               </a>
            </motion.div>

            {/* Service 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white p-8 group transition-all duration-300 hover:bg-[#C59074] hover:-translate-y-2 hover:shadow-xl"
            >
               <div className="w-16 h-16 bg-[#FAF6F2] rounded-full flex items-center justify-center mb-6 text-[#C59074] group-hover:bg-white/20 group-hover:text-white transition-colors duration-300">
                  <Sparkles className="w-6 h-6" />
               </div>
               <h4 className="font-serif text-2xl text-[#37322F] mb-4 group-hover:text-white transition-colors duration-300">Aromatherapy</h4>
               <p className="text-[#7C746E] text-sm leading-relaxed mb-6 group-hover:text-white/80 transition-colors duration-300">
                 Immerse yourself in essential oils and aromatic compounds crafted to balance your mood.
               </p>
               <a href="#" className="uppercase tracking-widest text-xs font-semibold text-[#37322F] border-b border-[#37322F] pb-1 group-hover:text-white group-hover:border-white transition-colors duration-300">
                 Explore
               </a>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16"
          >
            <button className="bg-[#37322F] text-white px-8 py-4 text-sm font-medium transition-transform hover:scale-105 shadow-sm">
              View All Services
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#292523] pt-20 pb-10 px-8 md:px-16 lg:px-24 text-white/80 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16 mb-16"
        >
           <div className="w-full md:w-1/3">
             <div className="flex items-center gap-3 text-xl font-medium tracking-tight mb-6">
                <img 
                  src="data:image/jpeg;base64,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" 
                  alt="Sikka Spa Logo"
                  className="w-10 h-10 object-cover rounded-full mix-blend-screen"
                  referrerPolicy="no-referrer"
                />
                <span className="font-serif tracking-wide text-white">Sikka Spa</span>
             </div>
             <p className="text-sm leading-relaxed mb-6">
               A private lavish urban 𝐒𝐏𝐀 𝐀𝐍𝐃 𝐒𝐀𝐋𝐎𝐍 located in the heart of Abuja. Refresh your beauty senses.
             </p>
           </div>

           <div className="w-full md:w-1/4 flex flex-col gap-3 text-sm">
             <h5 className="text-white font-semibold mb-2 uppercase tracking-widest text-[10px]">Contact</h5>
             <span className="flex items-start gap-2">
               <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#C59074]" />
               #23 colorado maitama, Abuja, Nigeria
             </span>
             <span className="mt-2 text-white/80">hello@sikkaspa.com</span>
           </div>
           
           <div className="w-full md:w-1/6 flex flex-col gap-3 text-sm">
             <h5 className="text-white font-semibold mb-2 uppercase tracking-widest text-[10px]">Explore</h5>
             <a href="#" className="hover:text-[#C59074] transition-colors">Home</a>
             <a href="#" className="hover:text-[#C59074] transition-colors">About Us</a>
             <a href="#" className="hover:text-[#C59074] transition-colors">Services</a>
             <a href="#" className="hover:text-[#C59074] transition-colors">Shop</a>
           </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/50"
        >
           <p>&copy; {new Date().getFullYear()} Sikka Spa. All rights reserved.</p>
           <div className="flex gap-6 mt-4 md:mt-0">
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
           </div>
        </motion.div>
      </footer>
    </div>
  );
}
