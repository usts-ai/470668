import React from 'react';
import { motion } from 'framer-motion';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: '🏡',
      title: 'Design Sur Mesure',
      description:
        'Chaque tiny house est conçue selon vos besoins et votre style de vie unique.',
    },
    {
      icon: '🌱',
      title: 'Écologique',
      description:
        'Matériaux durables et respectueux de l\'environnement pour un mode de vie responsable.',
    },
    {
      icon: '⚡',
      title: 'Énergie Autonome',
      description:
        'Solutions solaires et systèmes d\'énergie renouvelable intégrés.',
    },
    {
      icon: '🎨',
      title: 'Premium',
      description:
        'Finitions haut de gamme et matériaux de qualité supérieure.',
    },
    {
      icon: '🚚',
      title: 'Transportable',
      description:
        'Votre tiny house peut être déplacée et installée où vous le souhaitez.',
    },
    {
      icon: '💰',
      title: 'Rentable',
      description:
        'Investissement intelligent pour un mode de vie économique et durable.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Pourquoi choisir nos{' '}
            <span className="bg-gradient-to-r from-[#4A90E2] to-[#355E3B] bg-clip-text text-transparent">
              Tiny Houses
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez les avantages qui font de nos capsules homes le choix
            idéal pour votre nouveau mode de vie.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
