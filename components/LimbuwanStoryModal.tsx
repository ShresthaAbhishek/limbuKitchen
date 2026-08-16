"use client"
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, MapPin } from 'lucide-react'

interface Props {
  isOpen: boolean
  onClose: () => void
}

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const sheetVariants = {
  hidden: { y: '100%' },
  visible: {
    y: 0,
    transition: {
      type: 'tween' as const,
      duration: 0.4,
      ease: [0.32, 0.72, 0, 1] as [number, number, number, number],
    }
  },
  exit: {
    y: '100%',
    transition: {
      type: 'tween' as const,
      duration: 0.3,
      ease: 'easeIn' as const,
    }
  }
}

export default function LimbuwanStoryModal({ isOpen, onClose }: Props) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // Escape key to close
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/50 z-[99] backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal sheet */}
          <motion.div
            key="sheet"
            variants={sheetVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[100] bg-[#FDFAF4] overflow-y-auto w-full md:max-w-3xl mx-auto md:my-12 md:rounded-3xl shadow-2xl md:border md:border-[#E8DFCD]"
          >
            {/* Hero image */}
            <div className={`relative w-full h-[min(60vw,400px)] bg-[#FAF7F0] overflow-hidden group`}>
              <img 
                src="/images/Wide_cinematic_landscape_of_Limbuwan,_202606101939.jpeg" 
                alt="Limbuwan Heritage"
                className="w-full h-full object-cover transition-transform duration-[10s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              
              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 shadow flex items-center justify-center z-10 hover:bg-white transition-colors"
                aria-label="Close Limbuwan Story"
              >
                <X size={18} className="text-off-black" />
              </button>

              <div className="absolute bottom-0 left-0 px-8 pb-8">
                <p className="font-sans font-medium text-[12px] text-[#D38B2A] uppercase tracking-[0.2em] mb-2">
                  Our Heritage
                </p>
                <h2 className="font-display text-[42px] md:text-[56px] text-white leading-[1.1] text-shadow-sm">
                  The Story of Limbuwan
                </h2>
              </div>
            </div>

            {/* Content */}
            <div className="px-6 md:px-12 py-10 md:py-16 bg-[#FDFBF7]">
              
              {/* Intro / Pull Quote */}
              <div className="relative mx-auto max-w-2xl px-6 border-l-2 border-[#C9A227] mb-12">
                <p className="font-display italic text-[22px] md:text-[26px] text-[#3A2E1E] leading-[1.5]">
                  Beyond the towering peaks of Everest and Kanchenjunga lies Limbuwan—the ancient, mystical heartland of the Limbu people. A place where culinary traditions are as wild, untamed, and deeply rooted as the mountains themselves.
                </p>
              </div>

              {/* Story Blocks */}
              <div className="max-w-2xl mx-auto space-y-12">
                
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-[1px] bg-[#C9A227]"></span>
                    <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A227]">
                      The Origins
                    </p>
                  </div>
                  <h3 className="font-display text-[32px] font-light text-[#1A1714] leading-[1.2]">
                    A Culture Forged in the Hills
                  </h3>
                  <p className="font-sans text-[16px] md:text-[18px] text-[#4A4030] leading-[1.9] first-letter:text-6xl first-letter:font-display first-letter:text-[#C9A227] first-letter:float-left first-letter:mr-3 first-letter:mt-[-4px]">
                    The Limbu people are indigenous to the eastern hills of Nepal, a region historically known as Limbuwan. For centuries, our ancestors lived in harmony with the dense forests and steep terraces, relying on indigenous farming, foraging, and deep ancestral knowledge of the land. Our culture is characterized by the Mundhum—an ancient oral tradition that guides everything from our rituals to our respect for nature, and undeniably, our food.
                  </p>
                  <div className="w-full mt-4 rounded-2xl overflow-hidden shadow-xl border border-[#E8DFCD]/50">
                    <img 
                      src="/images/Cinematic,_atmospheric_portrait_of_a_202606101939.jpeg" 
                      alt="Portrait of Limbu Culture" 
                      className="w-full h-auto object-cover hover:scale-105 transition-transform duration-1000" 
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-6 pt-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-[1px] bg-[#C9A227]"></span>
                    <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A227]">
                      The Flavor Profile
                    </p>
                  </div>
                  <h3 className="font-display text-[32px] font-light text-[#1A1714] leading-[1.2]">
                    Fermented, Foraged, Bold
                  </h3>
                  <p className="font-sans text-[16px] md:text-[18px] text-[#4A4030] leading-[1.9]">
                    Limbu cuisine stands fiercely apart from other South Asian culinary traditions. Rather than relying heavily on imported spices, our food draws power from the environment. We celebrate pungent, deeply umami flavors achieved through natural fermentation—such as <span className="font-semibold text-[#D38B2A]">Kinema</span> (fermented soybeans) and <span className="font-semibold text-[#D38B2A]">Gundruk</span> (sun-dried fermented greens). We forage wild ingredients like <span className="font-semibold text-[#D38B2A]">Yangben</span>, an edible lichen found only on ancient alpine trees, requiring meticulous preparation before it can be consumed.
                  </p>
                  <p className="font-sans text-[16px] md:text-[18px] text-[#4A4030] leading-[1.9] mt-2">
                    Meats are traditionally smoked over open hearths in wooden houses, creating an unmistakable, earthy smokiness. To eat Limbu food is to taste the history of a people who learned to preserve the mountain's bounty to survive the harsh Himalayan winters.
                  </p>
                  <div className="w-full mt-4 rounded-2xl overflow-hidden shadow-xl border border-[#E8DFCD]/50">
                    <img 
                      src="/images/Traditional_Limbu_kitchen_scene_inside_202606101939.jpeg" 
                      alt="Traditional Limbu Kitchen Scene" 
                      className="w-full h-auto object-cover hover:scale-105 transition-transform duration-1000" 
                    />
                  </div>
                </div>

                <div className="w-full h-px bg-[#E8DFCD] my-2"></div>

                <div className="flex flex-col gap-6 pt-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-[1px] bg-[#C9A227]"></span>
                    <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A227]">
                      Our Mission
                    </p>
                  </div>
                  <h3 className="font-display text-[32px] font-light text-[#1A1714] leading-[1.2]">
                    Bringing Limbuwan to You
                  </h3>
                  <p className="font-sans text-[16px] md:text-[18px] text-[#4A4030] leading-[1.9]">
                    At Limbu Kitchen, we refuse to dilute our heritage. We bring you the unapologetic, authentic flavors of the eastern Himalayan foothills. Every dish we serve is an homage to our ancestors, a celebration of our vibrant culture, and an invitation for you to experience a culinary journey unlike any other.
                  </p>
                  <div className="w-full mt-4 rounded-2xl overflow-hidden shadow-xl border border-[#E8DFCD]/50">
                    <img 
                      src="/images/Close-up_of_a_traditionally_prepared_202606101939.jpeg" 
                      alt="Close-up of Traditional Preparation" 
                      className="w-full h-auto object-cover hover:scale-105 transition-transform duration-1000" 
                    />
                  </div>
                </div>
              </div>

              {/* Final Closing */}
              <div className="text-center pt-16 pb-8 border-t border-[#E8DFCD] mt-16 max-w-2xl mx-auto">
                <img src="/limbu.svg" alt="Limbu Logo" className="w-12 h-12 mx-auto mb-6 opacity-80" />
                <h3 className="font-display text-[26px] font-light text-[#1A1714] mb-3 leading-[1.2]">
                  Welcome to Limbu Kitchen.
                </h3>
              </div>

            </div>

            {/* Sticky CTA */}
            <div className="sticky bottom-0 bg-[#FDFAF4]/95 backdrop-blur-md px-6 md:px-12 py-5 border-t border-[#E8DFCD]/50">
              <button
                onClick={onClose}
                className="w-full h-[54px] bg-[#1A1714] text-[#FDFBF7] font-sans font-bold text-[14px] uppercase tracking-widest rounded-xl shadow-md hover:bg-[#D38B2A] transition-colors"
              >
                Close Story
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
