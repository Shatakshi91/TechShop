// SellerDashboard.jsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../../utils/axios'
import SellerLayout from '../../components/seller/SellerLayout'
import { PageLoader } from '../../components/common/Loader'
import { FiDollarSign, FiShoppingBag, FiPackage, FiAlertTriangle, FiArrowRight, FiTrendingUp } from 'react-icons/fi'

const SC = { Processing:'bg-yellow-500/10 text-yellow-400 border-yellow-500/20', Confirmed:'bg-blue-500/10 text-blue-400 border-blue-500/20', Shipped:'bg-indigo-500/10 text-indigo-400 border-indigo-500/20', 'Out for Delivery':'bg-orange-500/10 text-orange-400 border-orange-500/20', Delivered:'bg-green-500/10 text-green-400 border-green-500/20', Cancelled:'bg-red-500/10 text-red-400 border-red-500/20' }

export default function SellerDashboard() {
  const [data, setData]     = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => { API.get('/seller/dashboard').then(r=>setData(r.data)).catch(()=>{}).finally(()=>setLoading(false)) }, [])

  if (loading) return <SellerLayout><PageLoader/></SellerLayout>
  const { stats, recentOrders, lowStockProducts, monthlyRevenue, categoryDistribution } = data
  const mLabels = Object.keys(monthlyRevenue||{}); const mVals = Object.values(monthlyRevenue||{}); const maxRev = Math.max(...mVals, 1)
  const cLabels = Object.keys(categoryDistribution||{}); const cVals = Object.values(categoryDistribution||{}); const maxCat = Math.max(...cVals, 1)

  return (
    <SellerLayout>
      <div className="space-y-8 page-enter">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white">Dashboard <span className="text-cyan-400">⚡</span></h1>
          <p className="text-navy-400 text-sm mt-1">Your store overview</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon:FiDollarSign, label:'Revenue',    value:`₹${(stats.revenue||0).toLocaleString()}`, bg:'bg-green-500/10',  ic:'text-green-400',  border:'border-green-500/20' },
            { icon:FiShoppingBag,label:'Orders',     value:stats.totalOrders,                         bg:'bg-blue-500/10',   ic:'text-blue-400',   border:'border-blue-500/20' },
            { icon:FiPackage,    label:'Products',   value:stats.totalProducts,                       bg:'bg-violet-500/10', ic:'text-violet-400', border:'border-violet-500/20' },
            { icon:FiAlertTriangle,label:'Low Stock',value:stats.lowStockCount,                       bg:'bg-red-500/10',    ic:'text-red-400',    border:'border-red-500/20' },
          ].map(({ icon:I, label, value, bg, ic, border }) => (
            <div key={label} className={`card p-5 space-y-3 border ${border}`}>
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center border ${border}`}>
                <I size={18} className={ic}/>
              </div>
              <div>
                <p className="text-2xl font-bold text-white font-mono">{value}</p>
                <p className="text-xs text-navy-400 mt-0.5">{label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {mLabels.length > 0 && (
            <div className="card p-6 border-navy-700/50">
              <div className="flex items-center gap-2 mb-6">
                <FiTrendingUp size={16} className="text-cyan-400"/>
                <h2 className="font-semibold text-white">Monthly Revenue</h2>
              </div>
              <div className="flex items-end gap-2 h-40">
                {mLabels.map((m, i) => (
                  <div key={m} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-[10px] font-mono text-cyan-400">₹{Math.round(mVals[i]/1000)}k</span>
                    <div className="w-full rounded-t-lg bg-gradient-to-t from-cyan-500 to-cyan-400/60 transition-all duration-700 hover:from-cyan-400 min-h-[4px]"
                      style={{ height:`${(mVals[i]/maxRev)*130}px` }}/>
                    <span className="text-[9px] text-navy-500 font-mono">{m}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {cLabels.length > 0 && (
            <div className="card p-6 border-navy-700/50">
              <h2 className="font-semibold text-white mb-6">Products by Category</h2>
              <div className="space-y-3">
                {cLabels.map((c, i) => (
                  <div key={c} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-navy-200">{c}</span>
                      <span className="text-navy-500 font-mono">{cVals[i]}</span>
                    </div>
                    <div className="h-2 bg-navy-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full"
                        style={{ width:`${(cVals[i]/maxCat)*100}%` }}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {lowStockProducts?.length > 0 && (
          <div className="card p-5 border-orange-500/20 border-l-4 border-l-orange-400">
            <div className="flex items-center gap-2 mb-3">
              <FiAlertTriangle size={15} className="text-orange-400"/>
              <h2 className="font-semibold text-white">Low Stock Alert</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {lowStockProducts.slice(0,4).map(p => (
                <div key={p._id} className="flex items-center gap-3 bg-orange-500/5 border border-orange-500/10 rounded-xl p-3">
                  <img src={p.image} alt="" className="w-10 h-10 rounded-xl object-cover bg-navy-800 shrink-0"
                    onError={e=>e.target.src='https://via.placeholder.com/40/0d1b5e/22d3ee?text=⚡'}/>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white line-clamp-1">{p.name}</p>
                    <p className="text-xs text-orange-400 font-mono">Only {p.stock} left!</p>
                  </div>
                  <Link to={`/seller/products/edit/${p._id}`} className="text-cyan-400 hover:text-cyan-300">
                    <FiArrowRight size={14}/>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="card p-5 border-navy-700/50">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white">Recent Orders</h2>
            <Link to="/seller/orders" className="text-cyan-400 text-sm hover:text-cyan-300 flex items-center gap-1">View All <FiArrowRight size={13}/></Link>
          </div>
          {!recentOrders?.length ? (
            <p className="text-navy-500 text-sm text-center py-6">No orders yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-navy-700/30 text-left">
                    <th className="pb-3 text-xs text-navy-500 font-semibold uppercase font-mono">Order</th>
                    <th className="pb-3 text-xs text-navy-500 font-semibold uppercase">Customer</th>
                    <th className="pb-3 text-xs text-navy-500 font-semibold uppercase font-mono">Amount</th>
                    <th className="pb-3 text-xs text-navy-500 font-semibold uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-800/50">
                  {recentOrders?.slice(0,6).map(o => (
                    <tr key={o._id} className="hover:bg-cyan-500/5 transition-colors">
                      <td className="py-3 font-mono text-xs text-navy-400">#{o._id.slice(-6).toUpperCase()}</td>
                      <td className="py-3 font-medium text-white">{o.buyer?.name}</td>
                      <td className="py-3 font-mono font-semibold text-cyan-400">₹{o.totalAmount.toLocaleString()}</td>
                      <td className="py-3"><span className={`badge border text-xs ${SC[o.orderStatus]||'bg-navy-800 text-navy-300 border-navy-600'}`}>{o.orderStatus}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </SellerLayout>
  )
}
