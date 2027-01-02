import { BUSINESS_PLACEHOLDERS } from '../../data/content';
import { Link } from '../../hooks/useRouter';
import { BrandMark } from '../ui/BrandMark';

export function Footer() {
  return (
    <footer className="bg-[#0B0B0E] text-white/75 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-white/10">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block">
              <BrandMark tone="light" />
            </Link>
            <p className="mt-4 text-[14px] text-white/60 max-w-[320px] leading-relaxed">
              {BUSINESS_PLACEHOLDERS.tagline} A calm, modern destination to discover, compare, and configure Mac computers and studio accessories.
            </p>
            <div className="mt-6 space-y-1.5 text-[12px] text-white/50">
              <p>Email: {BUSINESS_PLACEHOLDERS.email}</p>
              <p>Phone: {BUSINESS_PLACEHOLDERS.phone}</p>
              <p>Address: {BUSINESS_PLACEHOLDERS.address}</p>
              <p>Hours: {BUSINESS_PLACEHOLDERS.hours}</p>
            </div>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold text-white tracking-[0.04em] mb-4">Mac Lineup</h3>
            <ul className="space-y-2.5 text-[13px]">
              <li><Link to="/mac" className="hover:text-white transition-colors">All Mac Models</Link></li>
              <li><Link to="/macbook-air" className="hover:text-white transition-colors">MacBook Air</Link></li>
              <li><Link to="/macbook-pro" className="hover:text-white transition-colors">MacBook Pro</Link></li>
              <li><Link to="/imac" className="hover:text-white transition-colors">iMac</Link></li>
              <li><Link to="/mac-mini" className="hover:text-white transition-colors">Mac mini</Link></li>
              <li><Link to="/mac-studio" className="hover:text-white transition-colors">Mac Studio</Link></li>
              <li><Link to="/mac-pro" className="hover:text-white transition-colors">Mac Pro</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold text-white tracking-[0.04em] mb-4">Store & Tools</h3>
            <ul className="space-y-2.5 text-[13px]">
              <li><Link to="/store" className="hover:text-white transition-colors">Store Catalogue</Link></li>
              <li><Link to="/accessories" className="hover:text-white transition-colors">Accessories</Link></li>
              <li><Link to="/compare" className="hover:text-white transition-colors">Compare Mac</Link></li>
              <li><Link to="/offers" className="hover:text-white transition-colors">Selected Offers</Link></li>
              <li><Link to="/checkout" className="hover:text-white transition-colors">Shopping Bag</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold text-white tracking-[0.04em] mb-4">Support & Policies</h3>
            <ul className="space-y-2.5 text-[13px]">
              <li><Link to="/support" className="hover:text-white transition-colors">Support & FAQ</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Certified Mac</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/policies/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/policies/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/policies/refund" className="hover:text-white transition-colors">Refund Policy</Link></li>
              <li><Link to="/policies/shipping" className="hover:text-white transition-colors">Shipping Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 space-y-3 text-[11px] text-white/45 leading-relaxed">
          <p>{BUSINESS_PLACEHOLDERS.pricingDisclaimer}</p>
          <p>{BUSINESS_PLACEHOLDERS.affiliationDisclaimer}</p>
          <p>{BUSINESS_PLACEHOLDERS.socialNote}</p>
          <p>
            Mac mini (M4, 2024) photo by Seasider53 via Wikimedia Commons (CC BY 4.0), cropped, resized, and converted to WebP.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white/50">
            <p>© {new Date().getFullYear()} CERTIFIED MAC. All rights reserved.</p>
            <p>India · Prices displayed in INR (Placeholder Catalogue)</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
