import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
import { useCartStore } from '../../store/index'
import {
  FiShoppingCart, FiHeart, FiUser, FiMenu, FiX,
  FiLogOut, FiPackage, FiGrid, FiZap
} from 'react-icons/fi'

export default function Navbar() {
  const { user, logout }    = useAuthStore()
  const { cart, fetchCart } = useCartStore()
  const navigate  = useNavigate()
  const location  = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { if (user?.role === 'buyer') fetchCart() }, [user])
  useEffect(() => { setMenuOpen(false); setUserMenu(false) }, [location.pathname])

  const cartCount = cart.reduce((a, i) => a + i.quantity, 0)

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-navy-950/95 backdrop-blur-md border-b border-cyan-500/20 shadow-cyan-sm'
        : 'bg-navy-950/80 backdrop-blur-sm border-b border-navy-700/30'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-cyan-gradient flex items-center justify-center shadow-cyan-sm group-hover:shadow-cyan-md transition-all">
              <FiZap size={16} className="text-navy-950 font-bold" />
            </div>
            <span className="font-display font-bold text-xl text-white group-hover:text-cyan-400 transition-colors">
              Tech<span className="text-cyan-400">Shop</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/"         className="text-navy-300 hover:text-cyan-400 font-medium transition-colors text-sm">Home</Link>
            <Link to="/products" className="text-navy-300 hover:text-cyan-400 font-medium transition-colors text-sm">Products</Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            {user ? (
              <>
                {user.role === 'buyer' && (
                  <>
                    <Link to="/wishlist" className="p-2.5 text-navy-300 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-xl transition-all">
                      <FiHeart size={19} />
                    </Link>
                    <Link to="/cart" className="relative p-2.5 text-navy-300 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-xl transition-all">
                      <FiShoppingCart size={19} />
                      {cartCount > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 bg-cyan-500 text-navy-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                          {cartCount > 9 ? '9+' : cartCount}
                        </span>
                      )}
                    </Link>
                  </>
                )}

                <div className="relative ml-1">
                  <button onClick={() => setUserMenu(v => !v)}
                    className="flex items-center gap-2 pl-1 pr-3 py-1.5 rounded-xl hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/20 transition-all">
                    {user.avatar
                      ? <img src={user.avatar} alt="" className="w-7 h-7 rounded-lg object-cover border border-cyan-500/30" />
                      : <div className="w-7 h-7 rounded-lg bg-cyan-gradient flex items-center justify-center text-navy-950 font-bold text-xs">
                          {user.name[0].toUpperCase()}
                        </div>
                    }
                    <span className="hidden md:block text-sm font-medium text-navy-200">{user.name.split(' ')[0]}</span>
                  </button>

                  {userMenu && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setUserMenu(false)} />
                      <div className="absolute right-0 mt-2 w-52 bg-navy-900 rounded-2xl border border-cyan-500/20 shadow-cyan-md py-2 animate-fade-in z-50">
                        <div className="px-4 py-2.5 border-b border-navy-700/50">
                          <p className="font-semibold text-white text-sm">{user.name}</p>
                          <p className="text-cyan-400 text-xs capitalize mt-0.5">{user.role}</p>
                        </div>
                        {user.role === 'buyer' ? (
                          <>
                            <Link to="/profile"  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-navy-200 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"><FiUser size={14}/> Profile</Link>
                            <Link to="/orders"   className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-navy-200 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"><FiPackage size={14}/> My Orders</Link>
                            <Link to="/wishlist" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-navy-200 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"><FiHeart size={14}/> Wishlist</Link>
                          </>
                        ) : (
                          <>
                            <Link to="/seller/dashboard" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-navy-200 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"><FiGrid size={14}/> Dashboard</Link>
                            <Link to="/seller/products"  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-navy-200 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"><FiPackage size={14}/> My Products</Link>
                            <Link to="/seller/orders"    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-navy-200 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"><FiUser size={14}/> Orders</Link>
                          </>
                        )}
                        <div className="border-t border-navy-700/50 mt-1">
                          <button onClick={() => { logout(); navigate('/') }}
                            className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors">
                            <FiLogOut size={14}/> Logout
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login"    className="btn-ghost text-sm py-2 px-4">Login</Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-5">Get Started</Link>
              </div>
            )}

            <button className="md:hidden p-2 text-navy-300 hover:text-cyan-400 rounded-xl hover:bg-cyan-500/10"
              onClick={() => setMenuOpen(v => !v)}>
              {menuOpen ? <FiX size={22}/> : <FiMenu size={22}/>}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-navy-700/30 py-3 animate-slide-up space-y-1 pb-4">
            <Link to="/"         className="block px-4 py-2.5 text-navy-200 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-xl">Home</Link>
            <Link to="/products" className="block px-4 py-2.5 text-navy-200 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-xl">Products</Link>
            {!user && (
              <>
                <Link to="/login"    className="block px-4 py-2.5 text-navy-200 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-xl">Login</Link>
                <Link to="/register" className="block px-4 py-2.5 text-cyan-400 font-semibold hover:bg-cyan-500/10 rounded-xl">Get Started Free</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
