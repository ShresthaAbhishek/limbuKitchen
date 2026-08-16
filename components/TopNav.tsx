"use client"
import { useState, useEffect } from 'react'
import { Menu, Search, X, MapPin, Phone, Clock } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { MENU } from '@/lib/menuData'
import { getImageUrl } from '@/lib/imageMapping'
import LimbuwanStoryModal from './LimbuwanStoryModal'

export default function TopNav() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isStoryOpen, setIsStoryOpen] = useState(false)

  // Prevent scrolling when drawer is open
  useEffect(() => {
    if (isOpen || isSearchOpen || isStoryOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen, isSearchOpen, isStoryOpen])

  const handleCategoryClick = (categoryName: string) => {
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent('setCategory', { detail: categoryName }));
    setTimeout(() => {
      document.getElementById('menu-feed')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const searchResults = searchQuery.trim() === '' ? [] : 
    MENU.flatMap(cat => cat.items.map(item => ({...item, catName: cat.category})))
    .filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <>
      <nav className="sticky top-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md h-[70px] flex items-center justify-between px-6 md:px-12 border-b border-[#E8DFCD]/50">
        <button onClick={() => setIsOpen(true)} className="p-2 -ml-2 text-[#D38B2A]">
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-2 md:gap-3">
          <img src="/limbu.svg" alt="Limbu Kitchen Logo" className="h-8 w-8 md:h-10 md:w-10" />
          <span className="font-sans font-bold text-[#D38B2A] text-[16px] md:text-[20px] tracking-[0.15em] uppercase">
            Limbu Kitchen
          </span>
        </div>
        <button onClick={() => setIsSearchOpen(true)} className="p-2 -mr-2 text-[#D38B2A]">
          <Search size={24} />
        </button>
      </nav>

      {/* Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
            />
            
            {/* Side Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
              className="fixed top-0 left-0 bottom-0 w-[85vw] max-w-[400px] bg-[#FDFBF7] z-50 shadow-2xl flex flex-col"
              style={{
                backgroundImage: "url('/images/pattern.png')",
                backgroundSize: '300px auto',
                backgroundRepeat: 'repeat'
              }}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#E8DFCD] bg-[#FDFBF7]/90 backdrop-blur">
                <div className="flex items-center gap-2">
                  <img src="/limbu.svg" alt="Limbu Kitchen Logo" className="h-6 w-6" />
                  <span className="font-sans font-bold text-[#D38B2A] text-[16px] tracking-[0.15em] uppercase">
                    Limbu Kitchen
                  </span>
                </div>
                <button onClick={() => setIsOpen(false)} className="p-2 -mr-2 text-[#8A7A5A]">
                  <X size={24} />
                </button>
              </div>

              {/* Drawer Links & Info */}
              <div className="flex-1 overflow-y-auto bg-[#FDFBF7]/90 backdrop-blur p-8 flex flex-col gap-10">
                <div className="flex flex-col gap-5">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setIsStoryOpen(true);
                    }}
                    className="font-display text-[26px] text-left text-[#C9A227] hover:opacity-80 transition-opacity"
                  >
                    Our Heritage: Limbuwan
                  </button>
                  <div className="h-px w-full bg-[#E8DFCD] shrink-0 mb-2" />
                  
                  <p className="font-sans font-bold text-[14px] text-[#D38B2A] tracking-[0.15em] uppercase mb-2">
                    Menu Categories
                  </p>
                  {MENU.map((category) => (
                    <a 
                      key={category.category}
                      href={`#${category.category}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleCategoryClick(category.category);
                      }} 
                      className="font-display text-[24px] text-[#1A1714] hover:text-[#D38B2A] transition-colors"
                    >
                      {category.category}
                    </a>
                  ))}
                </div>

                <div className="h-px w-full bg-[#E8DFCD] shrink-0" />

                <div className="flex flex-col gap-6">
                  <div>
                    <p className="font-sans font-bold text-[14px] text-[#D38B2A] tracking-[0.15em] uppercase flex items-center gap-2 mb-3">
                      <Clock size={16} /> Business Hours
                    </p>
                    <p className="font-sans text-[15px] text-[#5A5040] mb-1">Tu, Wed, Th, Sun <br/> 11AM - 9:30PM</p>
                    <p className="font-sans text-[15px] text-[#5A5040]">Fri, Sat <br/> 11AM - 10PM</p>
                  </div>

                  <div>
                    <p className="font-sans font-bold text-[14px] text-[#D38B2A] tracking-[0.15em] uppercase flex items-center gap-2 mb-3">
                      <Phone size={16} /> Contact Us
                    </p>
                    <p className="font-sans text-[15px] text-[#5A5040] mb-1">817-494-3253</p>
                    <p className="font-sans text-[15px] text-[#5A5040] flex items-start gap-1">
                      <MapPin size={16} className="mt-0.5 flex-shrink-0 opacity-70" />
                      <span>3104 Harwood Rd,<br/>Bedford, TX 76021</span>
                    </p>
                  </div>
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-[#FDFBF7] flex flex-col"
          >
            {/* Search Header */}
            <div className="flex items-center gap-3 px-6 md:px-12 py-4 border-b border-[#E8DFCD]">
              <Search className="text-[#D38B2A]" size={24} />
              <input 
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, ingredients..."
                className="flex-1 bg-transparent border-none outline-none text-[18px] font-sans text-[#1A1714] placeholder-[#8A7A5A]"
              />
              <button onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }} className="p-2 text-[#8A7A5A]">
                <X size={24} />
              </button>
            </div>

            {/* Search Results */}
            <div className="flex-1 overflow-y-auto p-6 md:px-12 bg-[#F5EFE0]/30">
              {searchQuery.trim() === '' ? (
                <div className="h-full flex flex-col items-center justify-center text-[#8A7A5A]">
                  <Search size={48} className="mb-4 opacity-20" />
                  <p className="font-sans text-[16px]">Type to explore our menu</p>
                </div>
              ) : searchResults.length === 0 ? (
                <div className="text-center text-[#8A7A5A] mt-10 font-sans text-[16px]">
                  No dishes found for "{searchQuery}"
                </div>
              ) : (
                <div className="flex flex-col gap-4 max-w-3xl mx-auto">
                  {searchResults.map((item, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => {
                        setIsSearchOpen(false);
                        setSearchQuery('');
                        handleCategoryClick(item.catName);
                      }}
                      className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-[#E8DFCD] cursor-pointer hover:border-[#D38B2A] transition-colors"
                    >
                      <img src={getImageUrl(item.catName, item.name)} alt={item.name} className="w-16 h-16 object-cover rounded-lg shrink-0" />
                      <div className="flex-1">
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="font-sans font-bold text-[#1A1714] text-[16px]">{item.name}</h3>
                          <span className="font-sans font-bold text-[#D38B2A]">${item.price.toFixed(2)}</span>
                        </div>
                        <p className="text-[14px] text-[#5A5040] line-clamp-2 mt-1">{item.description}</p>
                        <span className="inline-block mt-2 text-[12px] font-bold text-[#8A7A5A] uppercase tracking-wider bg-[#F5EFE0] px-2 py-1 rounded-md">
                          {item.catName}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <LimbuwanStoryModal isOpen={isStoryOpen} onClose={() => setIsStoryOpen(false)} />
    </>
  )
}
