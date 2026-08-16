export default function HeroSection() {
  return (
    <section className="px-6 md:px-12 pt-8 pb-4">
      <h1 className="font-sans font-bold text-[38px] md:text-[54px] leading-[1.1] text-off-black max-w-2xl">
        A culinary journey through the Himalayas and beyond.
      </h1>
      <div className="w-12 h-[3px] bg-gold mt-6" />
      <div
        className="w-full h-[2px] my-6 opacity-50"
        style={{
          background: 'repeating-linear-gradient(90deg, #C9A227 0, #C9A227 8px, transparent 8px, transparent 16px, #8B1A1A 16px, #8B1A1A 24px, transparent 24px, transparent 32px)'
        }}
      />
    </section>
  )
}
