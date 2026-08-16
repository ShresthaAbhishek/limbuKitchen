import { Leaf, Flame, WheatOff, Star, Heart } from 'lucide-react'

const TAG_STYLES: Record<string, string> = {
  'Vegan':          'bg-[#EEF5EE] text-[#3A6A3A] border border-[#C5DDC5]',
  'Vegetarian':     'bg-[#EBF2EB] text-[#2E5E2E] border border-[#C5DDC5]',
  'Gluten-Free':    'bg-[#FDF4EB] text-[#8C5A2A] border border-[#EACCA4]',
  'Spicy':          'bg-[#FDECEC] text-[#9A2222] border border-[#EAA2A2]',
  'Heritage':       'bg-[#F0EEF8] text-[#4A3D8A] border border-[#CAC4E2]',
  "Chef's Special": 'bg-gold/20 text-[#7A5E08] border border-gold/40',
  'Limbu Authentic':'bg-[#F4EBEB] text-[#703030] border border-[#DCA2A2]',
  'Must Try':       'bg-gold text-white border border-gold-muted',
  'Authentic':      'bg-[#F5F2EC] text-[#5A5040] border border-[#E0D5C0]',
  'Popular':        'bg-[#ECF4F8] text-[#2C5A7A] border border-[#BBD5E6]',
  'Fusion':         'bg-[#F8EEF6] text-[#8A3D73] border border-[#E2C4D8]',
}

const ICONS: Record<string, React.ReactNode> = {
  'Vegan': <Leaf size={10} className="mr-1" />,
  'Vegetarian': <Leaf size={10} className="mr-1" />,
  'Spicy': <Flame size={10} className="mr-1" />,
  'Gluten-Free': <WheatOff size={10} className="mr-1" />,
  "Chef's Special": <Star size={10} className="mr-1" />,
  'Must Try': <Heart size={10} className="mr-1" />,
}

const DEFAULT_STYLE = 'bg-[#FDFBF7] text-[#5A5040] border border-[#E8DFCD]'

export default function TagPill({ tag }: { tag: string }) {
  return (
    <span className={`inline-flex items-center font-sans font-bold text-[9px] uppercase tracking-widest rounded-full px-3 py-[4px] ${TAG_STYLES[tag] ?? DEFAULT_STYLE}`}>
      {ICONS[tag]}
      {tag}
    </span>
  )
}
