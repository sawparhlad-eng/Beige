import { motion } from 'motion/react';
import { Menu, X, Instagram, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-serif tracking-widest uppercase font-light">Beige</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10 text-sm tracking-widest uppercase font-medium text-stone-600">
          <a href="#about" className="hover:text-stone-900 transition-colors">About</a>
          <a href="#menu" className="hover:text-stone-900 transition-colors">Menu</a>
          <a href="#gallery" className="hover:text-stone-900 transition-colors">Gallery</a>
          <a href="#contact" className="hover:text-stone-900 transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://www.instagram.com/beigebangalore" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-stone-50 rounded-full transition-colors">
            <Instagram size={20} className="text-stone-600" />
          </a>
          <button 
            className="md:hidden p-2 text-stone-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-stone-100 p-6 flex flex-col gap-6 text-center tracking-widest uppercase text-sm"
        >
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="#menu" onClick={() => setIsOpen(false)}>Menu</a>
          <a href="#gallery" onClick={() => setIsOpen(false)}>Gallery</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </motion.div>
      )}
    </nav>
  );
}
