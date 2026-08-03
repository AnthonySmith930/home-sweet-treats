import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import InstagramIcon from '@/assets/icons/insta_logo.svg'
import FacebookIcon from '@/assets/icons/fb_logo.svg'
import AllergenDisclosure from '@/components/AllergenDisclosure'

const BrandColumn = () => {
  return (
    <div>
      <h3 className="text-lg font-bold text-amber-900">Home Sweet Treats</h3>
      <p className="mt-2 text-sm text-amber-800/80">Made fresh in Ceres, CA.</p>
    </div>
  )
}

const QuickLinksColumn = () => {
  return (
    <div>
      <h4 className="font-medium text-amber-900 mb-3">Quick Links</h4>
      <ul className="space-y-2 text-sm">
        <li>
          <Link to="/" className="text-amber-800 hover:text-amber-950">
            Home
          </Link>
        </li>
        <li>
          <Link to="/products" className="text-amber-800 hover:text-amber-950">
            Shop
          </Link>
        </li>
        <li>
          <Link to="/about" className="text-amber-800 hover:text-amber-950">
            About
          </Link>
        </li>
        <li>
          <Link to="/events" className="text-amber-800 hover:text-amber-950">
            Events
          </Link>
        </li>
        <li>
          <Link
            to="/special-order"
            className="text-amber-800 hover:text-amber-950"
          >
            Special Order
          </Link>
        </li>
      </ul>
    </div>
  )
}

const ContactAndSoclailColumn = () => {
  return (
    <div>
      <h4 className="font-medium text-amber-900 mb-3">Contact</h4>
      <a
        href="mailto:hello@homesweettreats.com"
        className="flex items-center gap-2 text-sm text-amber-800 hover:text-amber-950"
      >
        <Mail size={16} />
        hello@homesweettreats.com
      </a>
      <div className="flex gap-4 mt-4">
        <a
          href="https://instagram.com/yourhandle"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <img src={InstagramIcon} alt="Instagram" width={48} />
        </a>
        <a
          href="https://facebook.com/yourhandle"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <img src={FacebookIcon} alt="Facebook" width={48} />
        </a>
      </div>
    </div>
  )
}

const LegalRow = () => {
  return (
    <div className="border-t border-theme-base mt-6">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-amber-800/70">
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/privacy-policy" className="hover:text-color-accent">
            Privacy Policy
          </Link>
          <Link to="/terms-of-service" className="hover:text-color-accent">
            Terms of Service
          </Link>
          <Link to="/shipping-returns" className="hover:text-color-accent">
            Shipping & Returns
          </Link>
        </div>
        <p>
          &copy; {new Date().getFullYear()} Home Sweet Treats. All rights
          reserved.
        </p>
      </div>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-theme-bg-footer border-t border-amber-200 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <BrandColumn />
        <QuickLinksColumn />
        <ContactAndSoclailColumn />
      </div>

      <div className="max-w-6xl mx-auto px-6 text-color-accent">
        <AllergenDisclosure />
      </div>

      <LegalRow />
    </footer>
  )
}
