import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useProductStore } from '../store/index'
import ProductCard from '../components/common/ProductCard'
import { ProductSkeleton } from '../components/common/Loader'
import { FiArrowRight, FiStar, FiTruck, FiShield, FiAward, FiZap, FiCpu, FiWifi } from 'react-icons/fi'
import useSEO from '../hooks/useSEO'

const CATEGORIES = [
  { name:'Laptops',     emoji:'💻', color:'from-blue-500/20 to-blue-600/10',    border:'border-blue-500/20'  },
  { name:'Smartphones', emoji:'📱', color:'from-cyan-500/20 to-cyan-600/10',    border:'border-cyan-500/20'  },
  { name:'Tablets',     emoji:'📟', color:'from-violet-500/20 to-violet-600/10',border:'border-violet-500/20'},
  { name:'Headphones',  emoji:'🎧', color:'from-pink-500/20 to-pink-600/10',    border:'border-pink-500/20'  },
  { name:'Cameras',     emoji:'📷', color:'from-amber-500/20 to-amber-600/10',  border:'border-amber-500/20' },
  { name:'Gaming',      emoji:'🎮', color:'from-green-500/20 to-green-600/10',  border:'border-green-500/20' },
  { name:'Wearables',   emoji:'⌚', color:'from-teal-500/20 to-teal-600/10',   border:'border-teal-500/20'  },
  { name:'Smart Home',  emoji:'🏠', color:'from-orange-500/20 to-orange-600/10',border:'border-orange-500/20'},
]

const TESTIMONIALS = [
  { name:'Arjun Kapoor', city:'Bangalore', rating:5, text:'Amazing quality! My new laptop arrived perfectly packed. TechShop is now my go-to for all gadgets.', avatar:'👨‍💻' },
  { name:'Sneha Patel',  city:'Mumbai',    rating:5, text:'The headphones are phenomenal. Customer support was super responsive. Highly recommend!',         avatar:'👩' },
  { name:'Rohit Kumar',  city:'Delhi',     rating:5, text:'Got a great deal on the smartphone. Genuine product, fast delivery. 5 stars!',                   avatar:'👨' },
  { name:'Priya Singh',  city:'Pune',      rating:4, text:'Excellent platform for tech. The smart home devices work flawlessly. Will shop again.',           avatar:'👩‍💻' },
]

export default function HomePage() {
  const { featured, bestSellers, fetchFeatured, fetchBestSellers, loading } = useProductStore()

  useSEO({
    title: 'Next-Gen Tech Gadgets',
    description: 'Discover the latest laptops, smartphones, gaming gear & smart devices from top brands. Premium quality, unbeatable prices.'
  })

  useEffect(() => { fetchFeatured(); fetchBestSellers() }, [])

  return (
    <div className="page-enter">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-hero-gradient min-h-[88vh] flex items-center">
        {/* Grid pattern */}
        <div className="absolute inset-0 grid-pattern opacity-60" />
        {/* Glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div className="space-y-7 animate-slide-up">
              <div className="inline-flex items-center gap-2 bg-cyan-500/10 text-cyan-400 px-4 py-1.5 rounded-full text-sm font-medium border border-cyan-500/20">
                <FiZap size={13}/> Free shipping on orders above ₹999
              </div>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-white">Next-Gen</span><br />
                <span className="glow-text">Tech Gadgets</span><br />
                <span className="text-white">Delivered</span>
              </h1>
              <p className="text-navy-300 text-lg leading-relaxed max-w-md">
                Discover the latest laptops, smartphones, gaming gear & smart devices from top brands. Premium quality, unbeatable prices.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/products" className="btn-primary flex items-center gap-2 text-base py-3.5 px-8">
                  Shop Now <FiArrowRight size={18}/>
                </Link>
                <Link to="/register" className="btn-outline flex items-center gap-2 text-base py-3.5 px-8">
                  Become a Seller
                </Link>
              </div>
              <div className="flex gap-8 pt-2">
                {[['50k+','Products'],['20k+','Buyers'],['500+','Brands']].map(([n,l]) => (
                  <div key={l}>
                    <p className="font-display font-bold text-2xl text-cyan-400">{n}</p>
                    <p className="text-xs text-navy-400 mt-0.5">{l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right – floating device illustration */}
            <div className="flex justify-center animate-float">
              <div className="relative">
                {/* Central glow ring */}
                <div className="w-72 h-72 md:w-96 md:h-96 rounded-full border border-cyan-500/10 flex items-center justify-center animate-pulse-glow">
                  <div className="w-60 h-60 md:w-80 md:h-80 rounded-full border border-cyan-500/20 flex items-center justify-center">
                    <div className="w-44 h-44 md:w-60 md:h-60 rounded-full bg-gradient-to-br from-cyan-500/10 to-violet-500/10 flex items-center justify-center border border-cyan-500/10">
                      <span className="text-7xl md:text-8xl">💻</span>
                    </div>
                  </div>
                </div>
                {/* Orbiting icons */}
                {[
                  {e:'📱',p:'top-4 right-8',   d:'0s'   },
                  {e:'🎧',p:'bottom-8 left-4',  d:'0.7s' },
                  {e:'⌚',p:'top-16 left-0',    d:'1.4s' },
                  {e:'🎮',p:'bottom-4 right-4', d:'2.1s' },
                ].map(({e,p,d}) => (
                  <div key={e}
                    className={`absolute ${p} text-2xl animate-float bg-navy-800/80 backdrop-blur-sm rounded-xl p-3 border border-cyan-500/20 shadow-cyan-sm`}
                    style={{ animationDelay: d }}>
                    {e}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust Badges ─────────────────────────────────────── */}
      <section className="bg-navy-900/40 border-y border-navy-700/30 py-5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-4">
            {[
              {icon:FiTruck,  l:'Free Shipping',  s:'Orders above ₹999'},
              {icon:FiShield, l:'2-Year Warranty', s:'On all products'},
              {icon:FiAward,  l:'100% Genuine',    s:'Authorized dealers'},
            ].map(({icon:I,l,s}) => (
              <div key={l} className="flex items-center gap-3 justify-center">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                  <I size={18} className="text-cyan-400"/>
                </div>
                <div className="hidden sm:block">
                  <p className="font-semibold text-white text-sm">{l}</p>
                  <p className="text-navy-400 text-xs mt-0.5">{s}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ───────────────────────────────────────── */}
      <section className="py-16 relative">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle mb-10">Browse our wide range of tech products</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {CATEGORIES.map(({name,emoji,color,border}) => (
              <Link key={name} to={`/products?category=${name}`}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl bg-gradient-to-br ${color} border ${border} hover:shadow-cyan-sm hover:-translate-y-1 transition-all duration-200 group backdrop-blur-sm`}>
                <span className="text-3xl group-hover:scale-110 transition-transform duration-200">{emoji}</span>
                <span className="text-xs font-medium text-navy-200 text-center leading-tight group-hover:text-cyan-400 transition-colors">{name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ────────────────────────────────── */}
      <section className="py-16 bg-navy-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl font-bold text-white">Featured Products</h2>
              <p className="text-navy-400 mt-1">Handpicked top picks for you</p>
            </div>
            <Link to="/products" className="btn-ghost flex items-center gap-1 text-sm">View All <FiArrowRight size={14}/></Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {loading
              ? Array(8).fill(0).map((_,i) => <ProductSkeleton key={i}/>)
              : featured.length > 0
                ? featured.map(p => <ProductCard key={p._id} product={p}/>)
                : (
                  <div className="col-span-4 text-center py-16 text-navy-400">
                    <p className="text-5xl mb-3">⚡</p>
                    <p className="mb-4">No featured products yet!</p>
                    <Link to="/products" className="btn-primary inline-flex">Browse All</Link>
                  </div>
                )
            }
          </div>
        </div>
      </section>

      {/* ── Best Sellers ─────────────────────────────────────── */}
      {bestSellers.length > 0 && (
        <section className="py-16 relative">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="font-display text-3xl font-bold text-white">⚡ Best Sellers</h2>
                <p className="text-navy-400 mt-1">Most popular picks</p>
              </div>
              <Link to="/products" className="btn-ghost flex items-center gap-1 text-sm">View All <FiArrowRight size={14}/></Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {bestSellers.map(p => <ProductCard key={p._id} product={p}/>)}
            </div>
          </div>
        </section>
      )}

      {/* ── Seller CTA ───────────────────────────────────────── */}
      <section className="py-16 bg-navy-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy-800 via-navy-900 to-navy-800 p-10 md:p-16 text-center border border-cyan-500/20">
            {/* Glow corners */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-cyan-500/5 rounded-full blur-2xl"/>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-violet-500/8 rounded-full blur-2xl"/>
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"/>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-cyan-gradient mx-auto mb-6 flex items-center justify-center shadow-cyan-md">
                <FiCpu size={28} className="text-navy-950"/>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
                Are you a Tech <span className="glow-text">Vendor?</span>
              </h2>
              <p className="text-navy-300 text-lg mb-8 max-w-lg mx-auto">
                Join TechShop and reach thousands of tech enthusiasts. List your products and start selling today.
              </p>
              <Link to="/register" className="inline-flex items-center gap-2 btn-primary text-base py-3.5 px-8">
                Start Selling <FiArrowRight size={18}/>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────── */}
      <section className="py-16 relative">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">What Customers Say</h2>
          <p className="section-subtitle mb-10">Trusted by tech enthusiasts across India</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card p-6 space-y-3 hover:-translate-y-1 transition-all duration-200">
                <div className="flex gap-0.5">
                  {Array(t.rating).fill(0).map((_,s) => (
                    <FiStar key={s} size={13} className="text-cyan-400 fill-cyan-400"/>
                  ))}
                </div>
                <p className="text-navy-300 text-sm leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-1">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-lg">{t.avatar}</div>
                  <div>
                    <p className="font-semibold text-white text-sm">{t.name}</p>
                    <p className="text-navy-400 text-xs">{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
