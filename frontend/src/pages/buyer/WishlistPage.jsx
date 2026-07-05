import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useWishlistStore, useCartStore } from '../../store/index'
import { PageLoader } from '../../components/common/Loader'
import { FiShoppingCart, FiTrash2, FiHeart } from 'react-icons/fi'
import useSEO from '../../hooks/useSEO'

export default function WishlistPage() {
  useSEO({
    title: 'Your Wishlist',
    description: 'View and manage your favorite saved tech gadgets on TechShop.'
  })

  const { wishlist, loading, fetchWishlist, toggleWishlist } = useWishlistStore()
  const { addToCart } = useCartStore()
  useEffect(() => { fetchWishlist() }, [])
  if (loading) return <PageLoader/>

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 page-enter">
      <h1 className="font-display text-3xl font-bold text-white mb-8">Wishlist <FiHeart className="inline text-cyan-400" size={24}/></h1>
      {wishlist.length === 0 ? (
        <div className="text-center py-24">
          <div className="w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 mx-auto mb-6 flex items-center justify-center">
            <FiHeart size={32} className="text-cyan-400"/>
          </div>
          <h2 className="font-display text-2xl font-bold text-white mb-3">Your wishlist is empty</h2>
          <p className="text-navy-400 mb-8">Save products you love to buy later!</p>
          <Link to="/products" className="btn-primary inline-flex">Browse Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {wishlist.map(product => (
            <div key={product._id} className="card group hover:-translate-y-1 transition-all duration-300 overflow-hidden border-navy-700/50 hover:border-cyan-500/20">
              <div className="relative overflow-hidden bg-navy-900 aspect-square">
                <Link to={`/products/${product._id}`}>
                  <img src={product.image} alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    onError={e=>e.target.src='https://via.placeholder.com/400/0d1b5e/22d3ee?text=⚡'}/>
                </Link>
                <button onClick={() => toggleWishlist(product._id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-xl bg-navy-900/80 backdrop-blur-sm flex items-center justify-center border border-navy-600/50 hover:border-red-500/40 hover:text-red-400 text-navy-300 transition-all">
                  <FiTrash2 size={13}/>
                </button>
              </div>
              <div className="p-4">
                <p className="text-xs text-cyan-400/70 font-medium uppercase tracking-wide mb-1">{product.category}</p>
                <Link to={`/products/${product._id}`}>
                  <h3 className="font-semibold text-white text-sm mb-2 hover:text-cyan-400 transition-colors line-clamp-1">{product.name}</h3>
                </Link>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white font-mono">₹{product.price.toLocaleString()}</span>
                  <button onClick={() => addToCart(product._id)} disabled={product.stock === 0}
                    className="w-9 h-9 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-navy-950 flex items-center justify-center transition-all hover:scale-110 active:scale-95 disabled:opacity-30 shadow-cyan-sm">
                    <FiShoppingCart size={14}/>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
