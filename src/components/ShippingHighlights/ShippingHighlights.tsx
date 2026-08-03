import LottieComponent from 'lottie-react'
import packingAnimation from '@/assets/lottie/order-packed.json'
import truckAnimation from '@/assets/lottie/delivery-truck.json'
import receivedAnimation from '@/assets/lottie/order-received.json'

const Lottie = (LottieComponent as any).default || LottieComponent

const step1 = {
  id: 'packed',
  animation: packingAnimation,
  label: 'Carefully packed'
}

const step2 = {
  id: 'shipped',
  animation: truckAnimation,
  label: 'Shipped fast'
}

const step3 = {
  id: 'delivered',
  animation: receivedAnimation,
  label: 'Delivered fresh'
}

export default function ShippingHighlights() {
  return (
    <section className="py-16 px-6 bg-amber-50">
      <h2 className="text-3xl font-bold text-amber-900 mb-10 text-center">
        We Ship Nationwide
      </h2>
      <div className="flex flex-col md:flex-row justify-center items-center gap-12 max-w-4xl mx-auto">
        <div key={step1.id} className="flex flex-col items-center text-center">
          <div className="w-40 h-40 pb-16">
            <Lottie animationData={step1.animation} loop />
          </div>
          <p className="mt-2 font-medium text-amber-900">{step1.label}</p>
        </div>
        <div key={step2.id} className="flex flex-col items-center text-center">
          <div className="w-40 h-40 translate-y-5">
            <Lottie animationData={step2.animation} loop />
          </div>
          <p className="mt-2 font-medium text-amber-900">{step2.label}</p>
        </div>
        <div key={step3.id} className="flex flex-col items-center text-center">
          <div className="w-40 h-40">
            <Lottie animationData={step3.animation} loop />
          </div>
          <p className="mt-2 font-medium text-amber-900">{step3.label}</p>
        </div>
      </div>
    </section>
  )
}
