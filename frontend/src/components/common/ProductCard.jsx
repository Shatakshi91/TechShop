import { Link } from 'react-router-dom'
import { FiHeart, FiShoppingCart, FiStar, FiZap } from 'react-icons/fi'
import { FaHeart } from 'react-icons/fa'
import useAuthStore from '../../store/authStore'
import { useCartStore, useWishlistStore } from '../../store/index'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const { user }                        = useAuthStore()
  const { addToCart }                   = useCartStore()
  const { toggleWishlist, isWishlisted } = useWishlistStore()

  const wishlisted = isWishlisted(product._id)
  const discount   = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0

  const handleCart = async (e) => {
    e.preventDefault()
    if (!user) { toast.error('Please login first'); return }
    if (user.role !== 'buyer') { toast.error('Only buyers can add to cart'); return }
    await addToCart(product._id)
  }

  const handleWishlist = async (e) => {
    e.preventDefault()
    if (!user) { toast.error('Please login first'); return }
    if (user.role !== 'buyer') { toast.error('Only buyers can wishlist'); return }
    await toggleWishlist(product._id)
  }

  return (
    <Link to={`/products/${product._id}`} className="group block">
      <div className="card-glow group-hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">

        {/* Image */}
        <div className="relative overflow-hidden bg-navy-900 aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
            onError={e => { e.target.src = 'https://via.placeholder.com/400x400/0d1b5e/22d3ee?text=⚡' }}
          />

          {/* Scan line effect on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none overflow-hidden">
            <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent animate-scan" />
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isBestSeller && (
              <span className="badge bg-cyan-500/90 text-navy-950 text-[10px] backdrop-blur-sm">
                <FiZap size={9} className="mr-0.5 inline" />Best Seller
              </span>
            )}
            {discount > 0 && (
              <span className="badge bg-violet-500/90 text-white text-[10px] backdrop-blur-sm">{discount}% OFF</span>
            )}
            {product.stock === 0 && (
              <span className="badge bg-red-500/80 text-white text-[10px] backdrop-blur-sm">Out of Stock</span>
            )}
          </div>

          {/* Wishlist btn */}
          <button
            onClick={handleWishlist}
            className="absolute top-3 right-3 w-8 h-8 rounded-xl bg-navy-900/80 backdrop-blur-sm flex items-center justify-center border border-navy-600/50 hover:border-cyan-500/50 shadow-sm hover:scale-110 transition-all duration-200 opacity-0 group-hover:opacity-100"
          >
            {wishlisted
              ? <FaHeart size={13} className="text-cyan-400" />
              : <FiHeart size={13} className="text-navy-300" />
            }
          </button>
        </div>

        {/* Info */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs text-cyan-400/80 font-medium uppercase tracking-wide">{product.category}</p>
            {product.brand && <p className="text-xs text-navy-400 font-mono">{product.brand}</p>}
          </div>
          <h3 className="font-display font-semibold text-slate-200 text-sm mb-2 line-clamp-1 group-hover:text-cyan-400 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex">
              {[1,2,3,4,5].map(s => (
                <FiStar key={s} size={11}
                  className={s <= Math.round(product.rating) ? 'text-cyan-400 fill-cyan-400' : 'text-navy-600'} />
              ))}
            </div>
            <span className="text-xs text-navy-400">({product.numReviews})</span>
          </div>

          {/* Price + Cart */}
          <div className="flex items-center justify-between">
            <div>
              <span className="font-display font-bold text-white">₹{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-xs text-navy-500 line-through ml-1.5">₹{product.originalPrice.toLocaleString()}</span>
              )}
            </div>
            <button
              onClick={handleCart}
              disabled={product.stock === 0}
              className="w-9 h-9 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-navy-950 flex items-center justify-center transition-all hover:scale-110 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed shadow-cyan-sm"
            >
              <FiShoppingCart size={15} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
