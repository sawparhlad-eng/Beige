import { Instagram, MapPin, Phone, Clock, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-stone-900 text-stone-300 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div>
            <span className="text-3xl font-serif tracking-widest uppercase font-light text-white block mb-8">Beige</span>
            <p className="text-sm leading-loose font-light opacity-80">
              A space for slow mornings and sophisticated evenings. We believe in the beauty of simplicity and the art of fine dining.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.3em] text-white font-semibold">Visit Us</h4>
            <div className="space-y-4">
              <a 
                href="https://goo.gl/maps/example" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex gap-4 items-start hover:text-white transition-colors"
              >
                <MapPin size={18} className="shrink-0 mt-1" />
                <p className="text-sm leading-relaxed">
                  12th Main Rd, HAL 2nd Stage, Indiranagar,<br /> Bengaluru, Karnataka 560038
                </p>
              </a>
              <div className="flex gap-4 items-center">
                <Phone size={18} />
                <p className="text-sm">+91 80 4390 1234</p>
              </div>
              <div className="flex gap-4 items-center">
                <Mail size={18} />
                <p className="text-sm">hello@beigebangalore.com</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.3em] text-white font-semibold">Hours</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Mon - Thu</span>
                <span>8:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between text-sm font-medium text-white">
                <span>Fri - Sun</span>
                <span>8:00 AM - 11:30 PM</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.3em] text-white font-semibold">Follow</h4>
            <div className="flex gap-6">
              <a href="https://www.instagram.com/beigebangalore" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                <Instagram size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-medium opacity-50">
          <p>© 2026 Beige Bangalore. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
