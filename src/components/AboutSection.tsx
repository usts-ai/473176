import React from 'react';
import { motion } from 'framer-motion';

const AboutSection: React.FC = () => {
  const features = [
    {
      icon: '🥩',
      title: 'Qualité Premium',
      description: 'Sélection rigoureuse de nos fournisseurs pour garantir la meilleure qualité',
    },
    {
      icon: '🚚',
      title: 'Livraison Rapide',
      description: 'Livraison express pour préserver la fraîcheur de nos produits',
    },
    {
      icon: '🌱',
      title: 'Produits Locaux',
      description: 'Soutien aux producteurs locaux et respect de l\'environnement',
    },
    {
      icon: '⭐',
      title: 'Satisfaction Garantie',
      description: 'Engagement total envers la satisfaction de nos clients',
    },
  ];

  return (
    <section
      id="apropos"
      className="py-20 bg-white relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Pourquoi{' '}
            <span className="bg-gradient-to-r from-[#C62828] to-[#E60023] bg-clip-text text-transparent">
              Nous Choisir ?
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Une boucherie moderne alliant tradition et innovation pour vous
            offrir le meilleur
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="text-5xl mb-4"
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-[#C62828] to-[#E60023] rounded-3xl p-12 text-white text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Plus de 20 ans d&apos;expérience
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Notre savoir-faire artisanal au service de votre plaisir
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-white text-[#C62828] px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-shadow"
          >
            Nous Contacter
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
