import { Link } from 'react-router-dom'
import { FiTwitter, FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin, FiZap } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-navy-800/50 mt-20">
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-cyan-gradient flex items-center justify-center">
                <FiZap size={16} className="text-navy-950" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Tech<span className="text-cyan-400">Shop</span>
              </span>
            </div>
            <p className="text-sm text-navy-400 leading-relaxed">
              India's premier destination for premium tech gadgets, electronics & accessories. Quality guaranteed.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[FiTwitter, FiGithub, FiLinkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-navy-800 flex items-center justify-center hover:bg-cyan-500/20 hover:text-cyan-400 text-navy-400 border border-navy-700/50 hover:border-cyan-500/30 transition-all duration-200">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5">
              {[['Home','/'],['Products','/products'],['Login','/login'],['Register','/register']].map(([l,to]) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-navy-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                    <span className="text-cyan-500/60 text-xs">›</span> {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-wider">Categories</h3>
            <ul className="space-y-2.5">
              {['Laptops','Smartphones','Tablets','Headphones','Gaming','Cameras','Wearables','Smart Home'].map(cat => (
                <li key={cat}>
                  <Link to={`/products?category=${cat}`} className="text-sm text-navy-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                    <span className="text-cyan-500/60 text-xs">›</span> {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-wider">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-navy-400">
                <FiMapPin size={15} className="text-cyan-400 mt-0.5 shrink-0" />
                <span>Tech Park, Sector 62, Noida – 201301, UP</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-navy-400">
                <FiPhone size={15} className="text-cyan-400 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-navy-400">
                <FiMail size={15} className="text-cyan-400 shrink-0" />
                <span>hello@techshop.in</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-navy-800/50 py-5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-navy-500">
          <p>© {new Date().getFullYear()} TechShop. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <span>Payments by</span>
            <span className="text-cyan-400 font-semibold">Stripe</span>
            <span>&amp;</span>
            <span className="text-cyan-400 font-semibold">COD</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
