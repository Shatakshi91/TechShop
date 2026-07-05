import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartStore } from '../../store/index'
import { PageLoader } from '../../components/common/Loader'
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag, FiArrowRight, FiZap } from 'react-icons/fi'
import useSEO from '../../hooks/useSEO'

export default function CartPage() {
  useSEO({
    title: 'Shopping Cart',
    description: 'Review the items in your TechShop shopping cart and proceed to checkout.'
  })

  const { cart, loading, fetchCart, updateQuantity, removeFromCart } = useCartStore()
  const navigate = useNavigate()
  useEffect(() => { fetchCart() }, [])
  if (loading) return <PageLoader/>

  const subtotal = cart.reduce((a,i) => a + (i.product?.price||0)*i.quantity, 0)
  const shipping = subtotal >= 999 ? 0 : 99
  const total    = subtotal + shipping

  if (cart.length === 0) return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center page-enter">
      <div className="w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 mx-auto mb-6 flex items-center justify-center">
        <FiShoppingBag size={32} className="text-cyan-400"/>
      </div>
      <h2 className="font-display text-2xl font-bold text-white mb-3">Your cart is empty</h2>
      <p className="text-navy-400 mb-8">Add some awesome tech products to get started!</p>
      <Link to="/products" className="btn-primary inline-flex items-center gap-2"><FiZap size={16}/> Browse Products</Link>
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 page-enter">
      <h1 className="font-display text-3xl font-bold text-white mb-8">Shopping Cart <span className="text-cyan-400">⚡</span></h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-3">
          {cart.map(item => {
            const p = item.product; if (!p) return null
            return (
              <div key={p._id} className="card p-4 flex gap-4 hover:border-cyan-500/20 transition-all">
                <Link to={`/products/${p._id}`} className="shrink-0">
                  <img src={p.image} alt={p.name}
                    className="w-20 h-20 rounded-xl object-cover bg-navy-800 hover:scale-105 transition-transform"
                    onError={e=>e.target.src='https://via.placeholder.com/80/0d1b5e/22d3ee?text=⚡'}/>
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${p._id}`}>
                    <h3 className="font-semibold text-white hover:text-cyan-400 transition-colors line-clamp-1 text-sm">{p.name}</h3>
                  </Link>
                  <p className="text-cyan-400 font-bold mt-1">₹{p.price.toLocaleString()}</p>
                  <p className="text-xs text-navy-500 mt-0.5 font-mono">Stock: {p.stock}</p>
                </div>
                <div className="flex flex-col items-end justify-between shrink-0">
                  <button onClick={() => removeFromCart(p._id)} className="text-navy-600 hover:text-red-400 transition-colors p-1">
                    <FiTrash2 size={15}/>
                  </button>
                  <div className="flex items-center border border-navy-600/50 rounded-xl overflow-hidden bg-navy-900/40">
                    <button onClick={() => updateQuantity(p._id, item.quantity-1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-cyan-500/10 text-navy-300 hover:text-cyan-400 transition-colors">
                      <FiMinus size={12}/>
                    </button>
                    <span className="w-8 text-center text-sm font-mono font-semibold text-white">{item.quantity}</span>
                    <button onClick={() => updateQuantity(p._id, item.quantity+1)} disabled={item.quantity >= p.stock}
                      className="w-8 h-8 flex items-center justify-center hover:bg-cyan-500/10 text-navy-300 hover:text-cyan-400 transition-colors disabled:opacity-30">
                      <FiPlus size={12}/>
                    </button>
                  </div>
                  <p className="font-bold text-white text-sm font-mono">₹{(p.price*item.quantity).toLocaleString()}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="card p-6 h-fit sticky top-24 space-y-4 border-cyan-500/10">
          <h2 className="font-display text-lg font-bold text-white">Order Summary</h2>
          <div className="space-y-3 py-4 border-y border-navy-700/30">
            <div className="flex justify-between text-sm text-navy-300">
              <span>Subtotal ({cart.reduce((a,i)=>a+i.quantity,0)} items)</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm text-navy-300">
              <span>Shipping</span>
              <span className={shipping===0?'text-green-400 font-medium':''}>{shipping===0?'FREE':'₹'+shipping}</span>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-cyan-400/70 bg-cyan-500/5 border border-cyan-500/10 px-3 py-2 rounded-xl">
                Add ₹{999-subtotal} more for free shipping!
              </p>
            )}
          </div>
          <div className="flex justify-between font-bold text-white text-lg">
            <span>Total</span><span className="text-cyan-400">₹{total.toLocaleString()}</span>
          </div>
          <button onClick={() => navigate('/checkout')}
            className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 text-base">
            Checkout <FiArrowRight size={17}/>
          </button>
          <Link to="/products" className="block text-center text-sm text-cyan-400/70 hover:text-cyan-400 font-medium transition-colors">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
