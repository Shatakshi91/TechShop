import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../../utils/axios'
import { PageLoader } from '../../components/common/Loader'
import { FiPackage, FiArrowRight } from 'react-icons/fi'
import useSEO from '../../hooks/useSEO'

const SC = { Processing:'bg-yellow-500/10 text-yellow-400 border-yellow-500/20', Confirmed:'bg-blue-500/10 text-blue-400 border-blue-500/20', Shipped:'bg-indigo-500/10 text-indigo-400 border-indigo-500/20', 'Out for Delivery':'bg-orange-500/10 text-orange-400 border-orange-500/20', Delivered:'bg-green-500/10 text-green-400 border-green-500/20', Cancelled:'bg-red-500/10 text-red-400 border-red-500/20' }

export default function OrdersPage() {
  useSEO({
    title: 'Your Orders',
    description: 'View your order history and track shipments on TechShop.'
  })

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => { API.get('/orders/my').then(r=>setOrders(r.data.orders)).catch(()=>{}).finally(()=>setLoading(false)) }, [])
  if (loading) return <PageLoader/>

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 page-enter">
      <h1 className="font-display text-3xl font-bold text-white mb-8">My Orders <span className="text-cyan-400">📦</span></h1>
      {orders.length === 0 ? (
        <div className="text-center py-24">
          <div className="w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 mx-auto mb-6 flex items-center justify-center"><FiPackage size={32} className="text-cyan-400"/></div>
          <h2 className="font-display text-2xl font-bold text-white mb-3">No orders yet</h2>
          <p className="text-navy-400 mb-8">Start shopping to see your orders here!</p>
          <Link to="/products" className="btn-primary inline-flex">Browse Products</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order._id} className="card p-5 hover:-translate-y-0.5 transition-all border-navy-700/50 hover:border-cyan-500/20">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-mono text-xs text-navy-500">#{order._id.slice(-8).toUpperCase()}</span>
                    <span className={`badge border text-xs ${SC[order.orderStatus]||'bg-navy-800 text-navy-300 border-navy-600'}`}>{order.orderStatus}</span>
                    <span className={`badge text-xs ${order.paymentStatus==='Paid'?'bg-green-500/10 text-green-400':'bg-orange-500/10 text-orange-400'}`}>{order.paymentMethod} · {order.paymentStatus}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {order.items.slice(0,4).map((item,i) => (
                      <img key={i} src={item.image} alt={item.name}
                        className="w-10 h-10 rounded-xl object-cover bg-navy-800"
                        onError={e=>e.target.src='https://via.placeholder.com/40/0d1b5e/22d3ee?text=⚡'}/>
                    ))}
                    {order.items.length > 4 && <div className="w-10 h-10 rounded-xl bg-navy-800 border border-navy-600/50 flex items-center justify-center text-xs font-mono text-cyan-400">+{order.items.length-4}</div>}
                    <span className="text-sm text-navy-400 ml-1">{order.items.length} item{order.items.length>1?'s':''}</span>
                  </div>
                  <p className="text-xs text-navy-500 font-mono">{new Date(order.createdAt).toLocaleDateString('en-IN',{dateStyle:'medium'})}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-bold text-white font-mono">₹{order.totalAmount.toLocaleString()}</p>
                    <p className="text-xs text-navy-500">{order.paymentMethod}</p>
                  </div>
                  <Link to={`/orders/${order._id}`} className="flex items-center gap-1 text-cyan-400 font-medium text-sm hover:text-cyan-300 transition-colors whitespace-nowrap">
                    View <FiArrowRight size={13}/>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
