import { MENU_ITEMS } from '../data';
import { motion } from 'motion/react';

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-stone-400 text-xs tracking-[0.3em] uppercase block mb-4">The Selection</span>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900">Curated Menu</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {MENU_ITEMS.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-default"
            >
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-lg font-medium text-stone-900 group-hover:text-stone-600 transition-colors">
                  {item.name}
                </h3>
                <span className="text-stone-400 font-mono text-sm">{item.price}</span>
              </div>
              <p className="text-sm text-stone-500 leading-relaxed font-light">
                {item.description}
              </p>
              <div className="mt-4 h-[1px] w-full bg-stone-200 group-hover:bg-stone-900 transition-colors" />
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-stone-400 text-sm italic font-serif">
            * Our menu changes seasonally to ensure the freshest ingredients.
          </p>
        </div>
      </div>
    </section>
  );
}
