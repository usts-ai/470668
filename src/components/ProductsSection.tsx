import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ProductsSection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState(0);

  const products = [
    {
      name: 'Capsule Élégance',
      price: 'À partir de 45 000€',
      description:
        'Design moderne et épuré, parfaite pour un couple. 25m² d\'espace optimisé.',
      image:
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      features: ['25m²', 'Énergie solaire', 'Cuisine équipée', 'Salle de bain'],
    },
    {
      name: 'Capsule Familiale',
      price: 'À partir de 65 000€',
      description:
        'Espace généreux pour une petite famille. 35m² avec deux chambres.',
      image:
        'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80',
      features: ['35m²', '2 chambres', 'Grande terrasse', 'Isolation renforcée'],
    },
    {
      name: 'Capsule Premium',
      price: 'À partir de 85 000€',
      description:
        'Le summum du luxe et du confort. 40m² avec finitions haut de gamme.',
      image:
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
      features: ['40m²', 'Finitions premium', 'Domotique', 'Jardin intégré'],
    },
  ];

  return (
    <section id="produits" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Nos{' '}
            <span className="bg-gradient-to-r from-[#4A90E2] to-[#355E3B] bg-clip-text text-transparent">
              Modèles
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection de tiny houses et capsule homes, toutes
            personnalisables selon vos envies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedProduct(index)}
              className={`cursor-pointer rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all ${
                selectedProduct === index
                  ? 'ring-4 ring-[#4A90E2] scale-105'
                  : ''
              }`}
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="font-bold text-[#4A90E2]">
                    {product.price}
                  </span>
                </div>
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex flex-wrap gap-2">
                  {product.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-[#4A90E2]/10 text-[#4A90E2] rounded-full text-sm font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedProduct}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-[#4A90E2] to-[#355E3B] rounded-2xl p-8 text-white text-center"
          >
            <h3 className="text-2xl font-bold mb-4">
              Intéressé par {products[selectedProduct].name} ?
            </h3>
            <p className="mb-6 text-lg">
              Obtenez un devis personnalisé en quelques clics
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#4A90E2] rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Demander un devis
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProductsSection;
