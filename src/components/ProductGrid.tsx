import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from './ProductCard';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Entrecôte de Bœuf',
    description: 'Viande tendre et juteuse, parfaite pour un barbecue ou une grillade',
    price: 24.90,
    image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=800&q=80',
    category: 'Viande Rouge',
  },
  {
    id: 2,
    name: 'Filet de Porc',
    description: 'Filet de porc frais, idéal pour vos recettes préférées',
    price: 18.50,
    image: 'https://images.unsplash.com/photo-1546833614-07a6f3e6d1a0?w=800&q=80',
    category: 'Viande Rouge',
  },
  {
    id: 3,
    name: 'Cuisse de Poulet',
    description: 'Cuisse de poulet fermier, savoureuse et tendre',
    price: 12.90,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800&q=80',
    category: 'Volaille',
  },
  {
    id: 4,
    name: 'Saucisses Artisanales',
    description: 'Saucisses préparées selon notre recette traditionnelle',
    price: 15.90,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800&q=80',
    category: 'Charcuterie',
  },
  {
    id: 5,
    name: 'Côte de Bœuf',
    description: 'Pièce de choix pour les amateurs de viande de qualité',
    price: 32.90,
    image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=800&q=80',
    category: 'Viande Rouge',
  },
  {
    id: 6,
    name: 'Magret de Canard',
    description: 'Magret de canard fermier, tendre et parfumé',
    price: 28.50,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800&q=80',
    category: 'Volaille',
  },
  {
    id: 7,
    name: 'Jambon de Bayonne',
    description: 'Jambon de Bayonne AOP, affiné 12 mois minimum',
    price: 45.90,
    image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=800&q=80',
    category: 'Charcuterie',
  },
  {
    id: 8,
    name: 'Rôti de Veau',
    description: 'Rôti de veau tendre, parfait pour un repas dominical',
    price: 22.90,
    image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=800&q=80',
    category: 'Viande Rouge',
  },
];

const categories = ['Tous', 'Viande Rouge', 'Volaille', 'Charcuterie'];

const ProductGrid: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const filteredProducts =
    selectedCategory === 'Tous'
      ? mockProducts
      : mockProducts.filter((p) => p.category === selectedCategory);

  return (
    <section id="produits" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Notre{' '}
            <span className="bg-gradient-to-r from-[#C62828] to-[#E60023] bg-clip-text text-transparent">
              Sélection
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Découvrez notre gamme de produits frais, sélectionnés avec soin pour
            leur qualité exceptionnelle
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-[#C62828] text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="wait">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductGrid;
