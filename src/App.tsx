/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-stone-900 selection:bg-stone-200">
      <Header />
      <main>
        <Hero />
        <section id="about" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
            <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
              <img 
                src="/src/assets/images/beige_sculptural_exterior_1780827314757.png" 
                alt="Beige exterior"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-8">
              <span className="text-stone-400 text-xs tracking-[0.3em] uppercase block">Our Philosophy</span>
              <h2 className="text-4xl md:text-6xl font-serif leading-tight">Where minimalism meets gourmet craftsmanship</h2>
              <p className="text-stone-600 leading-loose font-light">
                Beige is more than just a cafe; it's a sanctuary designed for the curious and the refined. We bring together Bangalore's vibrant energy and a global bistro sensibility, creating a space where every cup of coffee and every plate of food is a testament to quality and simplicity.
              </p>
              <p className="text-stone-600 leading-loose font-light">
                From our meticulously sourced beans to our seasonal, locally-inspired menu, we invite you to slow down and savor the beige moments in life.
              </p>
              <div className="pt-6">
                <button className="px-8 py-3 border border-stone-200 hover:border-stone-900 transition-colors text-xs uppercase tracking-widest font-medium">
                  Read Our Story
                </button>
              </div>
            </div>
          </div>
        </section>
        <Menu />
        <section className="py-24 bg-stone-900 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 mb-16 flex justify-between items-end">
            <div>
              <span className="text-stone-500 text-xs tracking-[0.3em] uppercase block mb-4">Capturing Moments</span>
              <h2 className="text-4xl md:text-5xl font-serif text-white">Visual Journey</h2>
            </div>
            <a href="https://www.instagram.com/beigebangalore" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors uppercase tracking-widest text-[10px] font-medium border-b border-white/20 pb-1">
              Follow Our Story
            </a>
          </div>
          
          <div className="flex gap-6 px-6 overflow-x-auto pb-8 mask-fade-edges no-scrollbar">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="min-w-[300px] md:min-w-[400px] aspect-[9/16] relative group overflow-hidden bg-stone-800">
                <img 
                  src={i % 2 === 0 ? '/src/assets/images/hero_interior_1780827112803.png' : '/src/assets/images/beige_sculptural_exterior_1780827314757.png'}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700 group-hover:scale-105 transition-transform duration-[2s]"
                  alt="Visual Reel"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-500">
                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-8 left-8">
                  <p className="text-white text-sm font-medium tracking-wide">Behind the Craft</p>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mt-1">Video Reel</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}
