import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProductStore } from '../store/index'
import ProductCard from '../components/common/ProductCard'
import { ProductSkeleton } from '../components/common/Loader'
import { FiSearch, FiFilter, FiX } from 'react-icons/fi'
import useSEO from '../hooks/useSEO'

const CATS    = ['All','Laptops','Smartphones','Tablets','Headphones','Cameras','Gaming','Smart Home','Accessories','Wearables','Others']
const SORTS   = [
  { value:'newest',     label:'Newest First' },
  { value:'price-asc',  label:'Price: Low → High' },
  { value:'price-desc', label:'Price: High → Low' },
  { value:'rating',     label:'Top Rated' },
  { value:'popular',    label:'Most Popular' },
]

export default function ProductsPage() {
  useSEO({
    title: 'All Products',
    description: 'Browse our full catalog of premium laptops, smartphones, tablets, and smart accessories.'
  })

  const [params, setParams]   = useSearchParams()
  const { products, total, pages, loading, fetchProducts } = useProductStore()
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    keyword:  params.get('keyword')  || '',
    category: params.get('category') || 'All',
    minPrice: params.get('minPrice') || '',
    maxPrice: params.get('maxPrice') || '',
    rating:   params.get('rating')   || '',
    sort:     params.get('sort')     || 'newest',
    page:     Number(params.get('page') || 1),
  })

  useEffect(() => {
    const q = {}
    if (filters.keyword)  q.keyword  = filters.keyword
    if (filters.category && filters.category !== 'All') q.category = filters.category
    if (filters.minPrice) q.minPrice = filters.minPrice
    if (filters.maxPrice) q.maxPrice = filters.maxPrice
    if (filters.rating)   q.rating   = filters.rating
    if (filters.sort)     q.sort     = filters.sort
    q.page = filters.page; q.limit = 12
    setParams(q)
    fetchProducts(q)
  }, [filters])

  const up    = (k, v) => setFilters(f => ({ ...f, [k]: v, page: k !== 'page' ? 1 : v }))
  const reset = () => setFilters({ keyword:'', category:'All', minPrice:'', maxPrice:'', rating:'', sort:'newest', page:1 })
  const hasFilters = filters.category !== 'All' || filters.minPrice || filters.maxPrice || filters.rating

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 page-enter">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-white mb-1">All Products <span className="text-cyan-400">⚡</span></h1>
        <p className="text-navy-400 font-mono text-sm">{total} products found</p>
      </div>

      {/* Search + controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <FiSearch size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400"/>
          <input className="input-field pl-11" placeholder="Search laptops, phones, headphones..."
            value={filters.keyword} onChange={e => up('keyword', e.target.value)}/>
        </div>
        <select className="input-field w-auto min-w-[180px] cursor-pointer"
          value={filters.sort} onChange={e => up('sort', e.target.value)}>
          {SORTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <button onClick={() => setShowFilters(v => !v)}
          className={`flex items-center gap-2 px-4 py-3 rounded-xl border font-medium text-sm transition-all ${
            hasFilters ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-400' : 'border-navy-600/50 text-navy-300 hover:border-cyan-500/30'
          }`}>
          <FiFilter size={15}/> Filters {hasFilters && <span className="w-2 h-2 rounded-full bg-cyan-400"/>}
        </button>
      </div>

      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {CATS.map(cat => (
          <button key={cat} onClick={() => up('category', cat)}
            className={`px-4 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 border ${
              filters.category === cat
                ? 'bg-cyan-500 text-navy-950 border-cyan-500 shadow-cyan-sm'
                : 'bg-transparent border-navy-600/50 text-navy-300 hover:border-cyan-500/30 hover:text-cyan-400'
            }`}>{cat}</button>
        ))}
      </div>

      {/* Expanded filters */}
      {showFilters && (
        <div className="glass p-5 mb-6 animate-slide-up border-cyan-500/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white text-sm">Advanced Filters</h3>
            <button onClick={reset} className="text-sm text-cyan-400 hover:text-cyan-300 flex items-center gap-1"><FiX size={13}/> Reset</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-navy-400 mb-1.5 block">Min Price (₹)</label>
              <input type="number" className="input-field text-sm" placeholder="0"
                value={filters.minPrice} onChange={e => up('minPrice', e.target.value)}/>
            </div>
            <div>
              <label className="text-xs font-medium text-navy-400 mb-1.5 block">Max Price (₹)</label>
              <input type="number" className="input-field text-sm" placeholder="200000"
                value={filters.maxPrice} onChange={e => up('maxPrice', e.target.value)}/>
            </div>
            <div>
              <label className="text-xs font-medium text-navy-400 mb-1.5 block">Min Rating</label>
              <select className="input-field text-sm cursor-pointer"
                value={filters.rating} onChange={e => up('rating', e.target.value)}>
                <option value="">Any Rating</option>
                <option value="4">4★ & above</option>
                <option value="3">3★ & above</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {Array(12).fill(0).map((_,i) => <ProductSkeleton key={i}/>)}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-6xl mb-4">⚡</p>
          <h3 className="font-display text-xl font-bold text-white mb-2">No products found</h3>
          <p className="text-navy-400 mb-6">Try adjusting your search or filters</p>
          <button onClick={reset} className="btn-primary">Clear Filters</button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map(p => <ProductCard key={p._id} product={p}/>)}
          </div>
          {pages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-10">
              <button onClick={() => up('page', filters.page - 1)} disabled={filters.page === 1}
                className="px-4 py-2 rounded-xl border border-navy-600/50 text-sm text-navy-300 disabled:opacity-40 hover:border-cyan-500/40 hover:text-cyan-400 transition-all">
                ← Prev
              </button>
              {Array.from({ length: pages }, (_,i) => i+1).map(pg => (
                <button key={pg} onClick={() => up('page', pg)}
                  className={`w-9 h-9 rounded-xl text-sm font-medium transition-all ${
                    pg === filters.page ? 'bg-cyan-500 text-navy-950 shadow-cyan-sm' : 'border border-navy-600/50 text-navy-300 hover:border-cyan-500/40 hover:text-cyan-400'
                  }`}>{pg}</button>
              ))}
              <button onClick={() => up('page', filters.page + 1)} disabled={filters.page === pages}
                className="px-4 py-2 rounded-xl border border-navy-600/50 text-sm text-navy-300 disabled:opacity-40 hover:border-cyan-500/40 hover:text-cyan-400 transition-all">
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
