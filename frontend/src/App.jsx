import { Routes, Route, Navigate } from 'react-router-dom'
import useAuthStore from './store/authStore'
import Navbar        from './components/common/Navbar'
import Footer        from './components/common/Footer'
import HomePage      from './pages/HomePage'
import ProductsPage  from './pages/ProductsPage'
import ProductDetail from './pages/ProductDetail'
import LoginPage     from './pages/auth/LoginPage'
import RegisterPage  from './pages/auth/RegisterPage'
import CartPage      from './pages/buyer/CartPage'
import WishlistPage  from './pages/buyer/WishlistPage'
import CheckoutPage  from './pages/buyer/CheckoutPage'
import OrdersPage    from './pages/buyer/OrdersPage'
import OrderDetail   from './pages/buyer/OrderDetail'
import ProfilePage   from './pages/buyer/ProfilePage'
import SellerDashboard from './pages/seller/SellerDashboard'
import SellerProducts  from './pages/seller/SellerProducts'
import AddProduct      from './pages/seller/AddProduct'
import EditProduct     from './pages/seller/EditProduct'
import SellerOrders    from './pages/seller/SellerOrders'
import SellerProfile   from './pages/seller/SellerProfile'

const Guard = ({ children, role }) => {
  const { user, token } = useAuthStore()
  if (!token || !user) return <Navigate to="/login" replace />
  if (role && user.role !== role)
    return <Navigate to={user.role === 'seller' ? '/seller/dashboard' : '/'} replace />
  return children
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-navy-950">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/"             element={<HomePage />} />
          <Route path="/products"     element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/login"        element={<LoginPage />} />
          <Route path="/register"     element={<RegisterPage />} />
          <Route path="/cart"         element={<Guard role="buyer"><CartPage /></Guard>} />
          <Route path="/wishlist"     element={<Guard role="buyer"><WishlistPage /></Guard>} />
          <Route path="/checkout"     element={<Guard role="buyer"><CheckoutPage /></Guard>} />
          <Route path="/orders"       element={<Guard role="buyer"><OrdersPage /></Guard>} />
          <Route path="/orders/:id"   element={<Guard role="buyer"><OrderDetail /></Guard>} />
          <Route path="/profile"      element={<Guard role="buyer"><ProfilePage /></Guard>} />
          <Route path="/seller/dashboard"         element={<Guard role="seller"><SellerDashboard /></Guard>} />
          <Route path="/seller/products"          element={<Guard role="seller"><SellerProducts /></Guard>} />
          <Route path="/seller/products/add"      element={<Guard role="seller"><AddProduct /></Guard>} />
          <Route path="/seller/products/edit/:id" element={<Guard role="seller"><EditProduct /></Guard>} />
          <Route path="/seller/orders"            element={<Guard role="seller"><SellerOrders /></Guard>} />
          <Route path="/seller/profile"           element={<Guard role="seller"><SellerProfile /></Guard>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
