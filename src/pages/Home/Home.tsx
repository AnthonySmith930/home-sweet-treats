import heroImage from '@/assets/hero-bg.webp'
import FeaturedProducts from '@/components/FeaturedItems'
import ShippingHighlights from '@/components/ShippingHighlights'
import BakeryLogoText from '@/components/BakeryLogoText'

export default function HomePage() {
  return (
    <>
      <section
        className="relative min-h-screen bg-cover bg-center flex items-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="max-w-md pl-8 md:pl-16">
          <BakeryLogoText />
          <p className="mt-4 text-lg text-amber-800">
            Fresh-baked cookies, made with love.
          </p>
        </div>
      </section>
      <FeaturedProducts />
      <ShippingHighlights />
    </>
  )
}
