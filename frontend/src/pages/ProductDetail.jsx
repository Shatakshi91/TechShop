import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useProductStore, useCartStore, useWishlistStore } from '../store/index'
import useAuthStore from '../store/authStore'
import { PageLoader } from '../components/common/Loader'
import StarRating from '../components/common/StarRating'
import API from '../utils/axios'
import toast from 'react-hot-toast'
import { FiShoppingCart, FiHeart, FiTruck, FiShield, FiMinus, FiPlus, FiZap, FiAward } from 'react-icons/fi'
import { FaHeart } from 'react-icons/fa'
import useSEO from '../hooks/useSEO'

export default function ProductDetail() {
  const { id } = useParams()
  const { product, loading, fetchProduct } = useProductStore()

  useSEO({
    title: product ? product.name : 'Loading Product...',
    description: product ? product.description : 'Details for this premium gadget at TechShop.'
  })

  const { addToCart }                       = useCartStore()
  const { toggleWishlist, isWishlisted, fetchWishlist } = useWishlistStore()
  const { user }                            = useAuthStore()
  const [qty,      setQty]      = useState(1)
  const [review,   setReview]   = useState({ rating: 5, comment: '' })
  const [submitting, setSubmit] = useState(false)

  useEffect(() => { fetchProduct(id) }, [id])
  useEffect(() => { if (user?.role === 'buyer') fetchWishlist() }, [user])

  if (loading) return <PageLoader/>
  if (!product) return (
    <div className="text-center py-24">
      <p className="text-5xl mb-4">⚡</p>
      <p className="text-navy-300">Product not found</p>
      <Link to="/products" className="btn-primary mt-4 inline-flex">Back to Products</Link>
    </div>
  )

  const wishlisted = isWishlisted(product._id)
  const discount   = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0

  const handleAddToCart = async () => {
    if (!user) { toast.error('Please login first'); return }
    if (user.role !== 'buyer') { toast.error('Only buyers can add to cart'); return }
    await addToCart(product._id, qty)
  }

  const submitReview = async (e) => {
    e.preventDefault()
    if (!user) { toast.error('Please login first'); return }
    if (user.role !== 'buyer') { toast.error('Only buyers can review'); return }
    if (!review.comment.trim()) { toast.error('Please write a comment'); return }
    setSubmit(true)
    try {
      await API.post(`/products/${id}/review`, review)
      toast.success('Review submitted!')
      setReview({ rating: 5, comment: '' })
      fetchProduct(id)
    } catch (err) { toast.error(err.response?.data?.message || 'Failed') }
    finally { setSubmit(false) }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 page-enter">
      {/* Breadcrumb */}
      <nav className="text-sm text-navy-500 mb-6 flex items-center gap-2">
        <Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-cyan-400 transition-colors">Products</Link>
        <span>/</span>
        <span className="text-navy-300">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        {/* Image */}
        <div className="card overflow-hidden aspect-square relative">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover"
            onError={e => e.target.src='https://via.placeholder.com/600x600/0d1b5e/22d3ee?text=⚡'}/>
          {discount > 0 && (
            <div className="absolute top-4 left-4 badge bg-violet-500 text-white px-3 py-1.5 text-sm">{discount}% OFF</div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/20 to-transparent pointer-events-none"/>
        </div>

        {/* Info */}
        <div className="space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="badge bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs">{product.category}</span>
              {product.brand && <span className="badge bg-navy-800 text-navy-300 border border-navy-600/50 text-xs font-mono">{product.brand}</span>}
            </div>
            <h1 className="font-display text-3xl font-bold text-white">{product.name}</h1>
            {product.seller && (
              <p className="text-navy-400 text-sm mt-1">by <span className="text-cyan-400">{product.seller.shopName || product.seller.name}</span></p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <StarRating value={Math.round(product.rating)} readonly size={16}/>
            <span className="text-navy-300 text-sm">{product.rating?.toFixed(1)}</span>
            <span className="text-navy-500 text-sm">({product.numReviews} reviews)</span>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-display text-4xl font-bold text-white">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && <span className="text-navy-500 text-lg line-through">₹{product.originalPrice.toLocaleString()}</span>}
            {discount > 0 && <span className="text-green-400 text-sm font-semibold">Save ₹{(product.originalPrice - product.price).toLocaleString()}</span>}
          </div>

          <p className="text-navy-300 leading-relaxed">{product.description}</p>

          <div className="flex flex-wrap gap-2 text-sm">
            {product.warranty && <span className="badge bg-navy-800 border border-navy-600/50 text-navy-300"><FiAward size={11} className="mr-1 inline text-cyan-400"/>  {product.warranty}</span>}
            <span className={`badge border ${product.stock > 0 ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
              {product.stock > 0 ? `✓ In Stock (${product.stock})` : '✕ Out of Stock'}
            </span>
          </div>

          {product.stock > 0 && (
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-navy-600/50 rounded-xl overflow-hidden bg-navy-900/40">
                <button onClick={() => setQty(q => Math.max(1, q-1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-cyan-500/10 text-navy-300 hover:text-cyan-400 transition-colors">
                  <FiMinus size={14}/>
                </button>
                <span className="w-10 text-center font-semibold text-white font-mono">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q+1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-cyan-500/10 text-navy-300 hover:text-cyan-400 transition-colors">
                  <FiPlus size={14}/>
                </button>
              </div>
              <button onClick={handleAddToCart}
                className="flex-1 btn-primary flex items-center justify-center gap-2 py-3">
                <FiShoppingCart size={17}/> Add to Cart
              </button>
              <button onClick={() => user ? toggleWishlist(product._id) : toast.error('Please login')}
                className="w-12 h-12 rounded-xl border border-navy-600/50 flex items-center justify-center hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all">
                {wishlisted ? <FaHeart size={17} className="text-cyan-400"/> : <FiHeart size={17} className="text-navy-300"/>}
              </button>
            </div>
          )}

          <div className="flex gap-4 pt-2 border-t border-navy-700/30">
            <div className="flex items-center gap-2 text-sm text-navy-400"><FiTruck size={15} className="text-cyan-400"/> Free shipping ₹999+</div>
            <div className="flex items-center gap-2 text-sm text-navy-400"><FiShield size={15} className="text-cyan-400"/> Secure payment</div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-16">
        <h2 className="font-display text-2xl font-bold text-white mb-8">Reviews ({product.numReviews})</h2>
        <div className="grid md:grid-cols-2 gap-10">
          {user?.role === 'buyer' && (
            <div className="card p-6">
              <h3 className="font-semibold text-white mb-4">Write a Review</h3>
              <form onSubmit={submitReview} className="space-y-4">
                <div>
                  <label className="text-xs text-navy-400 mb-2 block">Your Rating</label>
                  <StarRating value={review.rating} onChange={r => setReview(f=>({...f,rating:r}))} size={22}/>
                </div>
                <div>
                  <label className="text-xs text-navy-400 mb-2 block">Your Review</label>
                  <textarea rows={4} className="input-field resize-none" placeholder="Share your experience..."
                    value={review.comment} onChange={e => setReview(f=>({...f,comment:e.target.value}))} required/>
                </div>
                <button type="submit" disabled={submitting} className="btn-primary w-full py-3 disabled:opacity-60">
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>
          )}
          <div className="space-y-4">
            {product.reviews?.length === 0 ? (
              <div className="text-center py-12 text-navy-500">
                <p className="text-3xl mb-2">⭐</p><p>No reviews yet. Be the first!</p>
              </div>
            ) : product.reviews.map((r, i) => (
              <div key={i} className="card p-5 space-y-2 hover:border-cyan-500/20 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-cyan-gradient flex items-center justify-center text-navy-950 font-bold text-xs">
                      {r.name[0].toUpperCase()}
                    </div>
                    <span className="font-semibold text-white text-sm">{r.name}</span>
                  </div>
                  <StarRating value={r.rating} readonly size={12}/>
                </div>
                <p className="text-navy-300 text-sm leading-relaxed">{r.comment}</p>
                <p className="text-navy-500 text-xs font-mono">{new Date(r.createdAt).toLocaleDateString('en-IN',{dateStyle:'medium'})}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
