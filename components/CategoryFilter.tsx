"use client"
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

interface Props {
  categories: string[]
  active: string
  onChange: (cat: string) => void
}

export default function CategoryFilter({ categories, active, onChange }: Props) {
  return (
    <div className="sticky top-[70px] z-40 bg-[#FDFBF7]/95 backdrop-blur-md pt-4 pb-4 border-b border-[#E8DFCD]/50">
      <div className="flex gap-3 overflow-x-auto px-6 md:px-12 pointer-events-auto items-center scrollbar-hide pb-2">
        {categories.map((cat) => {
          const isActive = active === cat
          const isLimbuSpecial = cat.toLowerCase() === 'limbu specials'
          
          let baseClasses = 'flex-shrink-0 px-6 py-[10px] text-[14px] font-medium font-sans transition-all duration-200 flex items-center gap-2'
          let activeClasses = ''
          let inactiveClasses = ''

          if (isLimbuSpecial) {
            // Eye-catching styling for Limbu Specials
            activeClasses = 'bg-gradient-to-r from-[#D9A05B] to-[#C59B27] text-white rounded-xl shadow-[0_0_15px_rgba(217,160,91,0.5)] border-b-[3px] border-[#936C18]'
            inactiveClasses = 'bg-gradient-to-r from-[#F4EEDF] to-[#EBE2C5] hover:from-[#EBE2C5] hover:to-[#D9CFA6] text-[#8A6A20] rounded-xl shadow-sm border border-[#D9CFA6]'
          } else {
            // Standard styling
            activeClasses = 'bg-[#C59B27] text-[#2A241E] rounded-xl shadow-[0_4px_10px_rgba(197,155,39,0.3)] border-b-[3px] border-[#A07C10]'
            inactiveClasses = 'bg-[#F4EEDF]/50 hover:bg-[#F4EEDF] rounded-xl text-[#7A6A4A]'
          }

          return (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => onChange(cat)}
              className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
            >
              {isLimbuSpecial && <Sparkles size={14} className={isActive ? 'text-white' : 'text-[#C59B27] animate-pulse'} />}
              {cat}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
