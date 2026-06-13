import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="/src/assets/images/hero_interior_1780827112803.png" 
          alt="Beige Cafe Interior" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-stone-900/30" />
      </div>

      <div className="relative h-full flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="inline-block text-white/90 text-sm tracking-[0.3em] uppercase mb-6 font-medium">
            Bangalore's Finest Bistro
          </span>
          <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 leading-tight">
            Elevated Simplicity
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-light mb-10 max-w-xl mx-auto leading-relaxed">
            Experience a curated blend of minimalist aesthetics and gourmet dining in the heart of the city.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#menu" 
              className="px-10 py-4 bg-white text-stone-900 uppercase tracking-widest text-sm font-semibold hover:bg-stone-100 transition-all flex items-center justify-center gap-2"
            >
              Explore Menu <ArrowRight size={18} />
            </a>
            <a 
              href="#contact" 
              className="px-10 py-4 border border-white text-white uppercase tracking-widest text-sm font-semibold hover:bg-white/10 transition-all text-center"
            >
              Find Us
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <span className="text-[10px] tracking-[0.4em] uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}
