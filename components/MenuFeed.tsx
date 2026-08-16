"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MENU } from '@/lib/menuData'
import { MenuItem, MenuCategory } from '@/types/menu'
import CategoryFilter from './CategoryFilter'
import DishCard from './DishCard'
import StoryModal from './StoryModal'

export default function MenuFeed() {
  const [activeCategory, setActiveCategory] = useState<string>(MENU[0]?.category || '')
  const [selectedDish, setSelectedDish] = useState<{
    dish: MenuItem
    category: MenuCategory
  } | null>(null)

  useEffect(() => {
    const handleSetCategory = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setActiveCategory(customEvent.detail);
      }
    };
    window.addEventListener('setCategory', handleSetCategory);
    return () => window.removeEventListener('setCategory', handleSetCategory);
  }, []);

  const activeSection = MENU.find(c => c.category === activeCategory) || MENU[0]
  const categories = MENU.map(c => c.category)

  return (
    <div id="menu-feed" className="pb-32 scroll-mt-20">
      <CategoryFilter
        categories={categories}
        active={activeCategory}
        onChange={setActiveCategory}
      />

      <div className="pt-8 px-6 md:px-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {activeSection.items.map((item) => (
              <DishCard
                key={item.id}
                item={item}
                category={activeSection}
                onTap={() => setSelectedDish({ dish: item, category: activeSection })}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <StoryModal
        dish={selectedDish?.dish ?? null}
        category={selectedDish?.category ?? null}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  )
}
