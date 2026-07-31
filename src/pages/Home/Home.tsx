import heroImage from '@/assets/hero-bg.webp'
import NavBar from '@/components/NavBar'
import FeaturedProducts from '@/components/FeaturedItems'

export default function HomePage() {
  return (
    <>
      <NavBar />
      <section
        className="relative min-h-screen bg-cover bg-center flex items-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="max-w-md pl-8 md:pl-16">
          <h1 className="text-5xl font-bold text-amber-900">
            Home Sweet Treats
          </h1>
          <p className="mt-4 text-lg text-amber-800">
            Fresh-baked cookies, made with love.
          </p>
        </div>
      </section>
      <FeaturedProducts />
    </>
  )
}
