"use client"
import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Share2, Cloud, MapPin, MessageCircle, Link2, ChevronLeft, ChevronRight } from 'lucide-react'
import DiamondDivider from './DiamondDivider'
import TagPill from './TagPill'
import { MenuItem, MenuCategory } from '@/types/menu'
import { getImageUrl, getHistoryImageUrl, getProcessImageUrl, getImageUrls } from '@/lib/imageMapping'

interface Props {
  dish: MenuItem | null
  category: MenuCategory | null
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

export default function StoryModal({ dish, category, onClose }: Props) {
  const [isShareOpen, setIsShareOpen] = useState(false)
  const imageUrl = dish && category ? getImageUrl(category.category, dish.name) : ''
  const historyImageUrl = dish && category ? getHistoryImageUrl(category.category, dish.name) : ''
  const processImageUrl = dish && category ? getProcessImageUrl(category.category, dish.name) : ''
  
  const extraImages = dish && category ? getImageUrls(category.category, dish.name) : []
  const galleryImages = extraImages.filter(img => img !== imageUrl)

  const isSpecialtyDish = dish ? (
    category?.category?.toLowerCase().includes('limbu special') ||
    ['thukpa', 'thenthuk', 'keema noodles', 'laphing', 'daal bhat', 'sargemba', 'sel roti', 'khaja set', 'momo'].some(n => dish.name.toLowerCase().includes(n))
  ) : false;

  // Lock body scroll when modal is open
  useEffect(() => {
    if (dish) {
      document.body.style.overflow = 'hidden'
      setIsShareOpen(false) // reset state on new dish
    }
    return () => { document.body.style.overflow = '' }
  }, [dish])

  // Escape key to close
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const shareText = dish ? `Ohh.... I'm having ${dish.name} at Limbu Kitchen, Bedford! 🤤` : '';
  const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://limbukitchen.com';

  const handleShareClick = async () => {
    try {
      if (!category || !dish) return;
      const dishImageUrl = getImageUrl(category.category, dish.name);
      
      // Attempt to fetch and share the image natively if supported
      if (navigator.share && navigator.canShare) {
        try {
          const response = await fetch(dishImageUrl);
          const blob = await response.blob();
          const file = new File([blob], `${dish.id}.jpg`, { type: blob.type });
          
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: 'Limbu Kitchen',
              text: shareText,
              url: shareUrl,
              files: [file]
            });
            return;
          }
        } catch (e) {
          // Fetch failed or canShare with files failed, fallback to text-only share
          console.warn("Could not share image file, falling back to text.");
        }
        
        // Text-only native share fallback
        await navigator.share({
          title: 'Limbu Kitchen',
          text: shareText,
          url: shareUrl
        });
        return;
      }
    } catch (err) {
      console.warn("Native share failed, opening custom popover.");
    }
    
    // Fallback if no navigator.share or if user cancelled
    setIsShareOpen(!isShareOpen);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setIsShareOpen(false);
  };

  return (
    <AnimatePresence>
      {dish && category && (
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
            className="fixed inset-0 z-[100] bg-[#FDFAF4] overflow-y-auto w-full md:max-w-2xl mx-auto md:my-12 md:rounded-3xl shadow-2xl md:border md:border-[#E8DFCD]"
          >
            {/* ① Hero image */}
            <div className={`relative w-full aspect-square sm:h-[400px] sm:aspect-auto bg-[#FAF7F0] overflow-hidden group`}>
              <img 
                src={imageUrl} 
                alt={`${dish?.name}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center z-10"
                aria-label="Close dish details"
              >
                <X size={16} className="text-off-black" />
              </button>
              {/* Share */}
              <div className="absolute top-3 right-3 z-20 flex flex-col items-end">
                <button
                  onClick={handleShareClick}
                  className="w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center mb-2 hover:bg-white transition-colors"
                  aria-label="Share dish"
                >
                  <Share2 size={16} className="text-off-black" />
                </button>
                
                {/* Share Dropdown */}
                <AnimatePresence>
                  {isShareOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -10 }}
                      className="bg-white rounded-xl shadow-xl border border-[#E8DFCD] overflow-hidden flex flex-col min-w-[160px]"
                    >
                      <a 
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`}
                        target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 hover:bg-[#FDFBF7] transition-colors border-b border-[#E8DFCD]"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                        <span className="font-sans text-[14px] text-off-black">Facebook</span>
                      </a>
                      <a 
                        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                        target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 hover:bg-[#FDFBF7] transition-colors border-b border-[#E8DFCD]"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                        <span className="font-sans text-[14px] text-off-black">X (Twitter)</span>
                      </a>
                      <a 
                        href={`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`}
                        target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 hover:bg-[#FDFBF7] transition-colors border-b border-[#E8DFCD]"
                      >
                        <MessageCircle size={18} className="text-green-600" />
                        <span className="font-sans text-[14px] text-off-black">WhatsApp</span>
                      </a>
                      <button 
                        onClick={handleCopyLink}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-[#FDFBF7] transition-colors text-left"
                      >
                        <Link2 size={18} className="text-gray-500" />
                        <span className="font-sans text-[14px] text-off-black">Copy Link</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {/* Eyebrow */}
              <div className="absolute bottom-0 left-0 px-4 pb-3">
                <p className="font-sans font-medium text-[10px] text-gold uppercase tracking-eyebrow">
                  {category.category}
                </p>
              </div>
            </div>

            {/* ② Header */}
            <div className="px-5 pt-5">
              <h2 className="font-display text-[32px] font-light text-off-black leading-[1.15]">
                {dish.name}
              </h2>
              <p className="font-display text-[20px] md:text-[22px] leading-[1.6] text-card-text mt-4">
                {dish.story}
              </p>

              {dish.variants && dish.variants.length > 0 && (
                <div className="mt-8 mb-6">
                  <h4 className="font-sans font-bold text-[14px] text-[#8A7A5A] uppercase tracking-widest mb-4">Preparations</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {dish.variants.map(v => (
                      <div key={v.name} className="flex justify-between items-center bg-[#FDFBF7] p-3 rounded-xl border border-[#E8DFCD]">
                        <span className="font-sans font-medium text-[14px] text-[#1A1714]">{v.name}</span>
                        <span className="font-sans font-bold text-[14px] text-[#C9A227]">${v.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {dish.modifiers && dish.modifiers.length > 0 && (
                <div className="mt-6 mb-6">
                  <h4 className="font-sans font-bold text-[14px] text-[#8A7A5A] uppercase tracking-widest mb-4">Add-ons</h4>
                  <div className="flex flex-col gap-2">
                    {dish.modifiers.map(m => (
                      <div key={m.name} className="flex justify-between items-center px-2 py-1">
                        <span className="font-sans font-medium text-[14px] text-[#5A5040]">Add {m.name}</span>
                        <span className="font-sans text-[14px] text-[#8A7A5A]">+${m.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-between items-start mt-2">
                <div className="flex flex-wrap gap-1 flex-1">
                  {dish.tags.map(tag => <TagPill key={tag} tag={tag} />)}
                </div>
                <span className="font-sans font-medium text-[18px] text-gold ml-4 flex-shrink-0 mt-0.5">
                  ${dish.price.toFixed(2)}
                </span>
              </div>
            </div>

            {/* ③ Diamond divider */}
            <DiamondDivider className="px-5 py-4" />

            {!isSpecialtyDish ? (
              <>
                {/* Standard Layout */}
                {dish.origin && (
                  <div className="mx-5 mb-5 p-4 bg-[#FDFBF7] border border-[#E8DFCD] rounded-xl shadow-sm overflow-hidden">
                    <p className="font-sans font-medium text-[11px] text-[#8A7A5A] uppercase tracking-[0.15em] mb-2 flex items-center gap-2">
                      <MapPin size={14} className="text-[#D38B2A]" />
                      History &amp; Origin
                    </p>
                    <p className="font-sans text-[14px] text-[#5A5040] leading-[1.6]">
                      {dish.origin}
                    </p>
                  </div>
                )}

                {dish.ingredients && dish.ingredients.length > 0 && (
                  <div className="mx-5 mb-5 p-4 bg-[#FAF7F0] border border-divider rounded-xl">
                    <p className="font-sans font-medium text-[11px] text-[#8A7A5A] uppercase tracking-eyebrow mb-3">
                      Ingredients &amp; Preparation
                    </p>
                    <div className="flex flex-wrap gap-[6px]">
                      {dish.ingredients.map(ing => (
                        <span
                          key={ing}
                          className="font-sans text-[11px] text-[#7A6A4A] bg-[#F0EAD8] border border-[#D5C8A0] rounded-full px-3 py-[5px]"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                    {dish.process && (
                      <div className="flex flex-col gap-[8px] pt-3 mt-3 border-t border-divider">
                        <div className="flex items-center gap-2">
                          <Cloud size={18} className="text-stone flex-shrink-0" />
                          <p className="font-sans font-medium text-[13px] text-body-text">The Process</p>
                        </div>
                        <p className="font-sans text-[13px] text-card-text italic leading-[1.5]">
                          {dish.process}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : (
              <>
                {/* Specialty Dish Legacy Layout */}
                <div className="px-5 mb-8 space-y-12">
                  
                  {/* Pull Quote / Introduction */}
                  <div className="relative my-10 mx-auto max-w-2xl px-6 border-l-2 border-[#C9A227]">
                    <p className="font-display italic text-[20px] text-[#3A2E1E] leading-[1.6]">
                      A true taste of the Himalayas, preserved and perfected over generations. This is not just food; it's a journey.
                    </p>
                  </div>

                  {/* History Block */}
                  {dish.origin && (
                    <div className="flex flex-col gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-6">
                          <span className="w-8 h-[1px] bg-[#C9A227]"></span>
                          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A227]">
                            The Heritage
                          </p>
                        </div>
                        <h3 className="font-display text-[28px] font-light text-[#1A1714] leading-[1.2] mb-6">
                          History &amp; Origin
                        </h3>
                        <p className="font-sans text-[15px] md:text-[16px] text-[#4A4030] leading-[1.9] first-letter:text-5xl first-letter:font-display first-letter:text-[#C9A227] first-letter:float-left first-letter:mr-3 first-letter:mt-[-4px]">
                          {dish.origin}
                        </p>
                      </div>
                      {historyImageUrl && (
                        <div className="w-full flex-shrink-0 mt-2">
                          <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#E8DFCD]/50">
                            <img
                              src={historyImageUrl}
                              alt="History & Origin"
                              className="w-full aspect-square object-cover"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Process Block */}
                  {dish.process && (
                    <div className="flex flex-col gap-6">
                      <div className="flex-1 mt-6">
                        <div className="flex items-center gap-3 mb-6">
                          <span className="w-8 h-[1px] bg-[#C9A227]"></span>
                          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A227]">
                            The Craft
                          </p>
                        </div>
                        <h3 className="font-display text-[28px] font-light text-[#1A1714] leading-[1.2] mb-6">
                          Ingredients &amp; Preparation
                        </h3>
                        {dish.ingredients && dish.ingredients.length > 0 && (
                          <div className="flex flex-wrap gap-[8px] mb-6">
                            {dish.ingredients.map(ing => (
                              <span
                                key={ing}
                                className="font-sans font-medium tracking-wide text-[11px] text-[#5A5040] bg-white border border-[#D5C8A0] rounded-sm px-3 py-[6px] uppercase"
                              >
                                {ing}
                              </span>
                            ))}
                          </div>
                        )}
                        <p className="font-sans text-[15px] md:text-[16px] text-[#4A4030] leading-[1.9]">
                          {dish.process}
                        </p>
                      </div>
                      {processImageUrl && (
                        <div className="w-full flex-shrink-0 mt-4 mb-2">
                          <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#E8DFCD]/50 group">
                            <img
                              src={processImageUrl}
                              alt="Preparation"
                              className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 border border-black/5 rounded-2xl pointer-events-none"></div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  
                  {/* Editorial Gallery Block */}
                  {galleryImages.length > 0 && (
                    <div className="mt-8">
                      <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-[1px] bg-[#C9A227]"></span>
                        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A227]">
                          Visual Feast
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {galleryImages.map((img, i) => (
                          <div key={i} className={`relative rounded-2xl overflow-hidden shadow-lg border border-[#E8DFCD]/50 group ${i === 2 && galleryImages.length === 3 ? 'sm:col-span-2 sm:aspect-[21/9] aspect-[4/5]' : 'aspect-[4/5] sm:aspect-square'}`}>
                            <img
                              src={img}
                              alt="Gallery Image"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 border border-black/5 rounded-2xl pointer-events-none"></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Final Quote/Closing */}
                  <div className="text-center pt-10 pb-4 border-t border-divider/50 mt-12">
                    <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#C9A227] mb-3">Our Commitment</p>
                    <h3 className="font-display text-[22px] font-light text-[#1A1714] mb-3 leading-[1.2]">
                      Rare. Authentic. Unapologetic.
                    </h3>
                  </div>

                </div>
              </>
            )}

            {/* ⑥ Sticky CTA */}
            <div className="sticky bottom-0 bg-[#FDFAF4] px-5 py-4 border-t border-[#E8DFCD]/50">
              <button
                onClick={onClose}
                className="w-full h-[48px] bg-white border border-[#E8DFCD] text-off-black font-sans font-medium text-[12px] uppercase tracking-cta rounded-lg shadow-sm hover:bg-[#FDFBF7] transition-colors"
              >
                Close Details
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
