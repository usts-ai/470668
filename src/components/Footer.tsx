import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const links = {
    entreprise: [
      { label: 'À propos', href: '#' },
      { label: 'Notre équipe', href: '#' },
      { label: 'Carrières', href: '#' },
      { label: 'Presse', href: '#' },
    ],
    produits: [
      { label: 'Nos modèles', href: '#produits' },
      { label: 'Personnalisation', href: '#' },
      { label: 'Options', href: '#' },
      { label: 'Galerie', href: '#' },
    ],
    support: [
      { label: 'FAQ', href: '#' },
      { label: 'Guide d\'achat', href: '#' },
      { label: 'Contact', href: '#contact' },
      { label: 'Support', href: '#' },
    ],
    légal: [
      { label: 'Mentions légales', href: '#' },
      { label: 'CGV', href: '#' },
      { label: 'Politique de confidentialité', href: '#' },
      { label: 'Cookies', href: '#' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'YouTube', icon: '📺', href: '#' },
  ];

  return (
    <footer id="contact" className="bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-[#4A90E2] to-[#D2B48C] bg-clip-text text-transparent">
                TinyHomes
              </h3>
              <p className="text-gray-400 mb-6 max-w-md">
                Créateurs de tiny houses et capsule homes premium. Transformez
                votre rêve d&apos;une vie minimaliste et écologique en réalité.
              </p>
              <div className="space-y-2 text-gray-400">
                <p className="flex items-center space-x-2">
                  <span>📍</span>
                  <span>123 Rue de l&apos;Innovation, 75000 Paris</span>
                </p>
                <p className="flex items-center space-x-2">
                  <span>📞</span>
                  <span>01 23 45 67 89</span>
                </p>
                <p className="flex items-center space-x-2">
                  <span>✉️</span>
                  <span>contact@tinyhomes.fr</span>
                </p>
              </div>
            </motion.div>
          </div>

          {Object.entries(links).map(([category, items], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
            >
              <h4 className="text-lg font-semibold mb-4 capitalize">
                {category}
              </h4>
              <ul className="space-y-3">
                {items.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5, color: '#4A90E2' }}
                      className="text-gray-400 hover:text-[#4A90E2] transition-colors text-sm"
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-400 text-sm"
            >
              © {new Date().getFullYear()} TinyHomes. Tous droits réservés.
            </motion.p>

            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-xl hover:bg-[#4A90E2] transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
