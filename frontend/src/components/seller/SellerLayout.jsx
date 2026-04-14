import { NavLink, useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
import { FiGrid, FiPackage, FiShoppingBag, FiUser, FiLogOut, FiPlusCircle, FiZap } from 'react-icons/fi'

const NAV = [
  { to: '/seller/dashboard',     icon: FiGrid,        label: 'Dashboard'   },
  { to: '/seller/products',      icon: FiPackage,     label: 'My Products' },
  { to: '/seller/products/add',  icon: FiPlusCircle,  label: 'Add Product' },
  { to: '/seller/orders',        icon: FiShoppingBag, label: 'Orders'      },
  { to: '/seller/profile',       icon: FiUser,        label: 'Profile'     },
]

export default function SellerLayout({ children }) {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen bg-navy-950">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 bg-navy-900/60 border-r border-navy-700/30 sticky top-16 h-[calc(100vh-64px)] hidden md:flex flex-col backdrop-blur-sm">
        <div className="p-5 border-b border-navy-700/30">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-gradient flex items-center justify-center shadow-cyan-sm">
              <FiZap size={18} className="text-navy-950" />
            </div>
            <div>
              <p className="font-display font-semibold text-white text-sm">{user?.shopName || user?.name}</p>
              <p className="text-xs text-cyan-400 mt-0.5">Seller</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} end={to === '/seller/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/20'
                    : 'text-navy-300 hover:bg-cyan-500/10 hover:text-cyan-400 border border-transparent'
                }`
              }>
              <Icon size={16} />{label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-navy-700/30">
          <button onClick={() => { logout(); navigate('/') }}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all border border-transparent hover:border-red-500/20">
            <FiLogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-navy-900/95 backdrop-blur-md border-t border-navy-700/30 z-40 flex">
        {NAV.slice(0, 4).map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === '/seller/dashboard'}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-medium transition-colors ${
                isActive ? 'text-cyan-400' : 'text-navy-400'
              }`
            }>
            <Icon size={19} />{label.split(' ')[0]}
          </NavLink>
        ))}
      </div>

      <main className="flex-1 min-w-0 p-4 md:p-8 pb-20 md:pb-8">
        {children}
      </main>
    </div>
  )
}
