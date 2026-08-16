"use client"
import { motion } from 'framer-motion'
import TagPill from './TagPill'
import { MenuItem, MenuCategory } from '@/types/menu'

import { getImageUrl } from '@/lib/imageMapping'

interface Props {
  item: MenuItem
  category: MenuCategory
  onTap: () => void
}

export default function DishCard({ item, category, onTap }: Props) {
  const imageUrl = getImageUrl(category.category, item.name)

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.1 }}
      onClick={onTap}
      className="relative w-full bg-gradient-to-br from-[#FFFCF6] to-[#F5EFE0] border border-[#E8DFCD] rounded-2xl shadow-sm overflow-hidden flex flex-col cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="w-full h-[200px] sm:h-[220px] relative shrink-0 border-b border-[#E8DFCD]">
        <img 
          src={imageUrl} 
          alt={item.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
          <div className="flex flex-wrap gap-2">
            {item.tags.map(tag => <TagPill key={tag} tag={tag} />)}
          </div>
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-[24px] md:text-[28px] font-bold text-[#1A1714] leading-[1.1] mb-2">
            {item.name}
          </h3>
          <p className="font-sans font-bold text-[18px] md:text-[20px] text-[#C9A227] mb-2">
            {item.variants && item.variants.length > 0 ? 'From ' : ''}${item.price.toFixed(2)}
          </p>
        </div>
        <p className="font-sans text-[11px] uppercase tracking-[0.15em] text-[#8A7A5A] leading-[1.4] mt-2 flex gap-1 items-center font-semibold">
          <span>TAP TO DISCOVER THE STORY</span>
          <span className="text-[#C9A227]">→</span>
        </p>
      </div>
    </motion.div>
  )
}
