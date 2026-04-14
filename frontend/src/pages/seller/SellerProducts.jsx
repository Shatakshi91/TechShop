// SellerProducts.jsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../../utils/axios'
import SellerLayout from '../../components/seller/SellerLayout'
import { PageLoader } from '../../components/common/Loader'
import toast from 'react-hot-toast'
import { FiPlus, FiEdit2, FiTrash2, FiAlertTriangle } from 'react-icons/fi'

export default function SellerProducts() {
  const [products, setProducts] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {
    API.get('/seller/products').then(r=>setProducts(r.data.products)).catch(()=>{}).finally(()=>setLoading(false))
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return
    setDeleting(id)
    try { await API.delete(`/products/${id}`); toast.success('Deleted'); setProducts(ps=>ps.filter(p=>p._id!==id)) }
    catch (err) { toast.error(err.response?.data?.message||'Failed') }
    finally { setDeleting(null) }
  }

  return (
    <SellerLayout>
      <div className="space-y-6 page-enter">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-white">My Products</h1>
            <p className="text-navy-400 text-sm mt-1 font-mono">{products.length} listed</p>
          </div>
          <Link to="/seller/products/add" className="btn-primary flex items-center gap-2 text-sm"><FiPlus size={15}/> Add Product</Link>
        </div>

        {loading ? <PageLoader/> : products.length === 0 ? (
          <div className="card text-center py-20 border-navy-700/50">
            <p className="text-5xl mb-4">⚡</p>
            <h3 className="font-display text-xl font-bold text-white mb-2">No products yet</h3>
            <p className="text-navy-400 mb-6">Add your first tech product to start selling!</p>
            <Link to="/seller/products/add" className="btn-primary inline-flex items-center gap-2"><FiPlus size={15}/> Add First Product</Link>
          </div>
        ) : (
          <div className="card overflow-hidden border-navy-700/50">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-navy-700/30">
                  <tr className="text-left">
                    {['Product','Category','Price','Stock','Rating','Actions'].map(h => (
                      <th key={h} className="px-5 py-3.5 text-xs font-semibold text-navy-400 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-800/40">
                  {products.map(p => (
                    <tr key={p._id} className="hover:bg-cyan-500/5 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img src={p.image} alt={p.name}
                            className="w-11 h-11 rounded-xl object-cover bg-navy-800 shrink-0"
                            onError={e=>e.target.src='https://via.placeholder.com/44/0d1b5e/22d3ee?text=⚡'}/>
                          <div>
                            <p className="font-semibold text-white text-sm line-clamp-1 max-w-[150px]">{p.name}</p>
                            <div className="flex gap-1 mt-0.5">
                              {p.isFeatured   && <span className="badge bg-cyan-500/10 text-cyan-400 text-[9px] border border-cyan-500/20">Featured</span>}
                              {p.isBestSeller && <span className="badge bg-violet-500/10 text-violet-400 text-[9px] border border-violet-500/20">Best Seller</span>}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-navy-300">{p.category}</td>
                      <td className="px-4 py-4">
                        <span className="font-semibold text-cyan-400 text-sm font-mono">₹{p.price.toLocaleString()}</span>
                        {p.originalPrice && <span className="text-xs text-navy-500 line-through ml-1 font-mono">₹{p.originalPrice.toLocaleString()}</span>}
                      </td>
                      <td className="px-4 py-4">
                        <span className={`badge text-xs font-mono ${p.stock===0?'bg-red-500/10 text-red-400':p.stock<=5?'bg-orange-500/10 text-orange-400':'bg-green-500/10 text-green-400'}`}>
                          {p.stock===0 ? 'Out' : p.stock<=5 ? <><FiAlertTriangle size={9} className="inline mr-0.5"/>{p.stock} left</> : `${p.stock}`}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span className="text-cyan-400 font-mono">★ {p.rating?.toFixed(1)||'–'}</span>
                        <span className="text-navy-500 text-xs ml-1 font-mono">({p.numReviews})</span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <Link to={`/seller/products/edit/${p._id}`}
                            className="w-8 h-8 flex items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border border-blue-500/20 transition-colors">
                            <FiEdit2 size={13}/>
                          </Link>
                          <button onClick={() => handleDelete(p._id)} disabled={deleting===p._id}
                            className="w-8 h-8 flex items-center justify-center rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-colors disabled:opacity-40">
                            <FiTrash2 size={13}/>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </SellerLayout>
  )
}
