import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import API from '../../utils/axios'
import { PageLoader } from '../../components/common/Loader'
import { FiArrowLeft, FiCheck, FiPackage, FiTruck, FiHome } from 'react-icons/fi'
import useSEO from '../../hooks/useSEO'

const STEPS = ['Processing','Confirmed','Shipped','Out for Delivery','Delivered']
const SC    = { Processing:'bg-yellow-500/10 text-yellow-400 border-yellow-500/20', Confirmed:'bg-blue-500/10 text-blue-400 border-blue-500/20', Shipped:'bg-indigo-500/10 text-indigo-400 border-indigo-500/20', 'Out for Delivery':'bg-orange-500/10 text-orange-400 border-orange-500/20', Delivered:'bg-green-500/10 text-green-400 border-green-500/20', Cancelled:'bg-red-500/10 text-red-400 border-red-500/20' }

export default function OrderDetail() {
  const { id } = useParams()
  const [order, setOrder]   = useState(null)
  const [loading, setLoading] = useState(true)

  useSEO({
    title: order ? `Order #${order._id.slice(-6).toUpperCase()}` : 'Order Details',
    description: 'View details, status, and payment summary for this TechShop order.'
  })

  useEffect(() => { API.get(`/orders/${id}`).then(r=>setOrder(r.data.order)).catch(()=>{}).finally(()=>setLoading(false)) }, [id])

  if (loading) return <PageLoader/>
  if (!order)  return <div className="text-center py-24 text-navy-400">Order not found</div>

  const currentStep = order.orderStatus === 'Cancelled' ? -1 : STEPS.indexOf(order.orderStatus)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 page-enter">
      <Link to="/orders" className="inline-flex items-center gap-2 text-navy-400 hover:text-cyan-400 mb-6 transition-colors text-sm">
        <FiArrowLeft size={15}/> Back to Orders
      </Link>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Order <span className="text-cyan-400 font-mono">#{order._id.slice(-8).toUpperCase()}</span></h1>
          <p className="text-navy-400 text-sm mt-1 font-mono">{new Date(order.createdAt).toLocaleDateString('en-IN',{dateStyle:'long'})}</p>
        </div>
        <span className={`badge border text-sm px-4 py-1.5 ${SC[order.orderStatus]||'bg-navy-800 text-navy-300 border-navy-600'}`}>{order.orderStatus}</span>
      </div>

      {/* Tracker */}
      {order.orderStatus !== 'Cancelled' && (
        <div className="card p-6 mb-6 border-cyan-500/10">
          <h2 className="font-semibold text-navy-300 mb-6 text-xs uppercase tracking-wider">Order Tracking</h2>
          <div className="relative">
            <div className="absolute top-4 left-4 right-4 h-px bg-navy-700/50">
              <div className="h-full bg-gradient-to-r from-cyan-400 to-cyan-500 transition-all duration-700"
                style={{ width: currentStep >= 0 ? `${(currentStep/(STEPS.length-1))*100}%` : '0%' }}/>
            </div>
            <div className="relative flex justify-between">
              {STEPS.map((step, i) => {
                const done = i < currentStep; const curr = i === currentStep
                return (
                  <div key={step} className="flex flex-col items-center gap-2">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center z-10 transition-all border ${
                      done ? 'bg-cyan-500 border-cyan-500 text-navy-950' :
                      curr ? 'bg-cyan-500 border-cyan-500 text-navy-950 ring-4 ring-cyan-500/20' :
                             'bg-navy-800 border-navy-600/50 text-navy-500'
                    }`}>
                      {done ? <FiCheck size={13}/> : i===0 ? <FiPackage size={13}/> : i===STEPS.length-1 ? <FiHome size={13}/> : <FiTruck size={13}/>}
                    </div>
                    <span className={`text-[10px] font-medium hidden sm:block text-center leading-tight max-w-[60px] ${curr?'text-cyan-400':done?'text-navy-300':'text-navy-600'}`}>{step}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-5 border-navy-700/50">
          <h2 className="font-semibold text-white mb-4">Order Items</h2>
          <div className="space-y-3">
            {order.items.map((item, i) => (
              <div key={i} className="flex gap-3 items-center">
                <img src={item.image} alt={item.name}
                  className="w-12 h-12 rounded-xl object-cover bg-navy-800 shrink-0"
                  onError={e=>e.target.src='https://via.placeholder.com/48/0d1b5e/22d3ee?text=⚡'}/>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white line-clamp-1">{item.name}</p>
                  <p className="text-xs text-navy-400 font-mono">₹{item.price.toLocaleString()} × {item.quantity}</p>
                </div>
                <p className="font-semibold text-white text-sm font-mono shrink-0">₹{(item.price*item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-navy-700/30 mt-4 pt-4 space-y-2">
            <div className="flex justify-between text-sm text-navy-400"><span>Subtotal</span><span>₹{order.subtotal.toLocaleString()}</span></div>
            <div className="flex justify-between text-sm text-navy-400">
              <span>Shipping</span>
              <span className={order.shippingCharge===0?'text-green-400':''}>{order.shippingCharge===0?'FREE':'₹'+order.shippingCharge}</span>
            </div>
            <div className="flex justify-between font-bold text-white pt-2 border-t border-navy-700/30">
              <span>Total</span><span className="text-cyan-400 font-mono">₹{order.totalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-5 border-navy-700/50">
            <h2 className="font-semibold text-white mb-3">Shipping Address</h2>
            <div className="text-sm text-navy-300 space-y-1">
              <p className="font-medium text-white">{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.phone}</p>
              <p>{order.shippingAddress.street}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} – {order.shippingAddress.pincode}</p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>
          <div className="card p-5 border-navy-700/50">
            <h2 className="font-semibold text-white mb-3">Payment</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-navy-400">Method</span><span className="text-white font-medium">{order.paymentMethod}</span></div>
              <div className="flex justify-between"><span className="text-navy-400">Status</span>
                <span className={`font-semibold ${order.paymentStatus==='Paid'?'text-green-400':'text-orange-400'}`}>{order.paymentStatus}</span>
              </div>
            </div>
          </div>
          {order.statusHistory?.length > 0 && (
            <div className="card p-5 border-navy-700/50">
              <h2 className="font-semibold text-white mb-3">Timeline</h2>
              <div className="space-y-3">
                {[...order.statusHistory].reverse().map((h, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 mt-1.5 shrink-0"/>
                    <div>
                      <p className="text-sm font-medium text-white">{h.status}</p>
                      {h.note && <p className="text-xs text-navy-400">{h.note}</p>}
                      <p className="text-xs text-navy-500 font-mono">{new Date(h.timestamp).toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
