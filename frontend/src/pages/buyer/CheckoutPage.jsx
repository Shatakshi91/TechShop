import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useSEO from '../../hooks/useSEO'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { useCartStore } from '../../store/index'
import useAuthStore from '../../store/authStore'
import API from '../../utils/axios'
import toast from 'react-hot-toast'
import { PageLoader } from '../../components/common/Loader'
import { FiTruck, FiCreditCard, FiCheck, FiZap } from 'react-icons/fi'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK || 'pk_test_placeholder')

function Form() {
  const { cart, clearCart, fetchCart, loading } = useCartStore()
  const { user }            = useAuthStore()
  const navigate            = useNavigate()
  const stripe              = useStripe()
  const elements            = useElements()

  const [step,    setStep]    = useState(1)
  const [method,  setMethod]  = useState('COD')
  const [placing, setPlacing] = useState(false)
  const [checkedCart, setCheckedCart] = useState(false)
  const [addr,    setAddr]    = useState({
    fullName: user?.name||'', phone: user?.phone||'',
    street: user?.address?.street||'', city: user?.address?.city||'',
    state: user?.address?.state||'', pincode: user?.address?.pincode||'', country:'India',
  })

  useEffect(() => {
    let active = true
    fetchCart().finally(() => {
      if (active) setCheckedCart(true)
    })
    return () => { active = false }
  }, [fetchCart])

  useEffect(() => {
    if (checkedCart && !loading && cart.length === 0) {
      toast.error('Your cart is empty')
      navigate('/cart', { replace: true })
    }
  }, [cart.length, checkedCart, loading, navigate])

  const subtotal = cart.reduce((a,i) => a+(i.product?.price||0)*i.quantity, 0)
  const shipping = subtotal >= 999 ? 0 : 99
  const total    = subtotal + shipping
  const up = (k, v) => setAddr(a => ({ ...a, [k]: v }))

  const placeOrder = async () => {
    if (cart.length === 0) {
      toast.error('Your cart is empty')
      navigate('/cart', { replace: true })
      return
    }
    if (method === 'Stripe' && (!stripe || !elements)) {
      toast.error('Payment form is still loading')
      return
    }

    setPlacing(true)
    try {
      const items = cart.map(i => ({ product: i.product._id, quantity: i.quantity }))
      if (method === 'COD') {
        const res = await API.post('/orders', { items, shippingAddress: addr, paymentMethod:'COD' })
        toast.success('Order placed! ⚡')
        await clearCart()
        navigate(`/orders/${res.data.order._id}`)
      } else {
        const { data: { clientSecret } } = await API.post('/payment/create-intent', { amount: total })
        const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
          payment_method: { card: elements.getElement(CardElement) }
        })
        if (error) throw new Error(error.message)
        const res = await API.post('/orders', { items, shippingAddress: addr, paymentMethod:'Stripe', stripePaymentIntentId: paymentIntent.id })
        toast.success('Payment successful! ⚡')
        await clearCart()
        navigate(`/orders/${res.data.order._id}`)
      }
    } catch (err) { toast.error(err.response?.data?.message || err.message || 'Failed') }
    finally { setPlacing(false) }
  }

  const STEPS = ['Shipping Address', 'Payment']

  if (!checkedCart || loading) return <PageLoader/>

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 page-enter">
      <h1 className="font-display text-3xl font-bold text-white mb-8">Checkout <span className="text-cyan-400">⚡</span></h1>

      {/* Steps */}
      <div className="flex items-center gap-4 mb-10">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold transition-all ${
              step > i+1 ? 'bg-cyan-500 text-navy-950' : step === i+1 ? 'bg-cyan-500 text-navy-950 ring-4 ring-cyan-500/20' : 'bg-navy-800 text-navy-400 border border-navy-600/50'
            }`}>
              {step > i+1 ? <FiCheck size={14}/> : i+1}
            </div>
            <span className={`text-sm font-medium ${step === i+1 ? 'text-cyan-400' : 'text-navy-500'}`}>{s}</span>
            {i === 0 && <div className="w-12 h-px bg-navy-700/50 mx-2"/>}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {step === 1 && (
            <div className="card p-6 space-y-4 animate-fade-in border-cyan-500/10">
              <h2 className="font-semibold text-white text-lg">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <label className="text-xs font-medium text-navy-400 mb-1.5 block">Full Name *</label>
                  <input className="input-field" required value={addr.fullName} onChange={e=>up('fullName',e.target.value)}/>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="text-xs font-medium text-navy-400 mb-1.5 block">Phone *</label>
                  <input className="input-field" required value={addr.phone} onChange={e=>up('phone',e.target.value)}/>
                </div>
                <div className="col-span-2">
                  <label className="text-xs font-medium text-navy-400 mb-1.5 block">Street Address *</label>
                  <input className="input-field" required value={addr.street} onChange={e=>up('street',e.target.value)}/>
                </div>
                <div>
                  <label className="text-xs font-medium text-navy-400 mb-1.5 block">City *</label>
                  <input className="input-field" required value={addr.city} onChange={e=>up('city',e.target.value)}/>
                </div>
                <div>
                  <label className="text-xs font-medium text-navy-400 mb-1.5 block">State *</label>
                  <input className="input-field" required value={addr.state} onChange={e=>up('state',e.target.value)}/>
                </div>
                <div>
                  <label className="text-xs font-medium text-navy-400 mb-1.5 block">Pincode *</label>
                  <input className="input-field" required value={addr.pincode} onChange={e=>up('pincode',e.target.value)}/>
                </div>
                <div>
                  <label className="text-xs font-medium text-navy-400 mb-1.5 block">Country</label>
                  <input className="input-field bg-navy-800/50 cursor-not-allowed" readOnly value="India"/>
                </div>
              </div>
              <button onClick={() => {
                if (!addr.fullName||!addr.phone||!addr.street||!addr.city||!addr.state||!addr.pincode) { toast.error('Fill all required fields'); return }
                setStep(2)
              }} className="btn-primary w-full py-3.5 mt-2">Continue to Payment →</button>
            </div>
          )}

          {step === 2 && (
            <div className="card p-6 space-y-4 animate-fade-in border-cyan-500/10">
              <h2 className="font-semibold text-white text-lg">Payment Method</h2>
              <label className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                method==='COD' ? 'border-cyan-500/40 bg-cyan-500/5' : 'border-navy-600/50 hover:border-cyan-500/20'
              }`}>
                <input type="radio" name="pay" value="COD" checked={method==='COD'} onChange={()=>setMethod('COD')} className="accent-cyan-500"/>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center"><FiTruck size={17} className="text-green-400"/></div>
                  <div>
                    <p className="font-semibold text-white">Cash on Delivery</p>
                    <p className="text-xs text-navy-400">Pay when your order arrives</p>
                  </div>
                </div>
              </label>
              <label className={`flex items-start gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                method==='Stripe' ? 'border-cyan-500/40 bg-cyan-500/5' : 'border-navy-600/50 hover:border-cyan-500/20'
              }`}>
                <input type="radio" name="pay" value="Stripe" checked={method==='Stripe'} onChange={()=>setMethod('Stripe')} className="accent-cyan-500 mt-3"/>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center"><FiCreditCard size={17} className="text-violet-400"/></div>
                    <div>
                      <p className="font-semibold text-white">Pay with Card (Stripe)</p>
                      <p className="text-xs text-navy-400">Visa, Mastercard, etc.</p>
                    </div>
                  </div>
                  {method === 'Stripe' && (
                    <div className="p-3 border border-navy-600/50 rounded-xl bg-navy-900/60">
                      <CardElement options={{ style: { base: { fontSize:'15px', color:'#e2e8f0', '::placeholder':{ color:'#4a5568' } }, invalid:{ color:'#f87171' } } }}/>
                    </div>
                  )}
                </div>
              </label>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep(1)} className="btn-outline flex-1 py-3">← Back</button>
                <button onClick={placeOrder} disabled={placing || (method === 'Stripe' && !stripe)} className="btn-primary flex-1 py-3 disabled:opacity-60">
                  {placing ? 'Placing...' : <><FiZap size={15} className="inline mr-1"/>Place Order (₹{total.toLocaleString()})</>}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="card p-5 h-fit sticky top-24 space-y-3 border-cyan-500/10">
          <h3 className="font-semibold text-white">Your Order</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {cart.map(item => item.product && (
              <div key={item.product._id} className="flex gap-3 items-center">
                <img src={item.product.image} alt="" className="w-12 h-12 rounded-xl object-cover bg-navy-800 shrink-0"/>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-navy-200 line-clamp-1">{item.product.name}</p>
                  <p className="text-xs text-navy-500 font-mono">×{item.quantity}</p>
                </div>
                <span className="text-xs font-semibold text-white font-mono shrink-0">₹{(item.product.price*item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-navy-700/30 pt-3 space-y-2">
            <div className="flex justify-between text-sm text-navy-400"><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
            <div className="flex justify-between text-sm text-navy-400">
              <span>Shipping</span>
              <span className={shipping===0?'text-green-400 font-medium':''}>{shipping===0?'FREE':'₹'+shipping}</span>
            </div>
            <div className="flex justify-between font-bold text-white pt-1 border-t border-navy-700/30">
              <span>Total</span><span className="text-cyan-400 font-mono">₹{total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  useSEO({
    title: 'Checkout',
    description: 'Complete your tech gadget purchase securely via Stripe on TechShop.'
  })

  return <Elements stripe={stripePromise}><Form/></Elements>
}
