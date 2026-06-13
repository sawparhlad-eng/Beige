import { motion } from 'motion/react';

export default function Gallery() {
  const images = [
    { src: '/src/assets/images/brunch_dish_1780827127131.png', alt: 'Avocado & Burrata Tartine', span: 'col-span-2 row-span-2' },
    { src: '/src/assets/images/specialty_coffee_1780827140946.png', alt: 'Pistachio Rose Latte', span: 'col-span-1 row-span-1' },
    { src: '/src/assets/images/signature_tiramisu_beige_1780827334223.png', alt: 'Signature Tiramisu', span: 'col-span-1 row-span-1' },
    { src: '/src/assets/images/truffle_pasta_beige_1780827348497.png', alt: 'Truffle Pasta', span: 'col-span-1 row-span-1' },
    { src: '/src/assets/images/beige_sculptural_exterior_1780827314757.png', alt: 'Sculptural Exterior', span: 'col-span-1 row-span-1' },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-stone-400 text-xs tracking-[0.3em] uppercase block mb-4">Atmosphere</span>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900">The Beige Collective</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`${img.span} overflow-hidden bg-stone-100 group`}
            >
              <img 
                src={img.src} 
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
