import TopNav from '@/components/TopNav'
import HeroSection from '@/components/HeroSection'
import MenuFeed from '@/components/MenuFeed'

export default function Home() {
  return (
    <main className="bg-[#FDFBF7] min-h-screen">

      <div className="max-w-7xl mx-auto relative w-full">
        <TopNav />
        <HeroSection />
        <MenuFeed />
      </div>
    </main>
  )
}
