import { create } from 'zustand'
import API from '../utils/axios'
import toast from 'react-hot-toast'

export const useCartStore = create((set, get) => ({
  cart: [], loading: false,

  fetchCart: async () => {
    set({ loading: true })
    try { const res = await API.get('/cart'); set({ cart: res.data.cart, loading: false }) }
    catch { set({ loading: false }) }
  },

  addToCart: async (productId, quantity = 1) => {
    try {
      const res = await API.post('/cart', { productId, quantity })
      set({ cart: res.data.cart })
      toast.success('Added to cart ⚡')
      return true
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); return false }
  },

  updateQuantity: async (productId, quantity) => {
    try { const res = await API.put(`/cart/${productId}`, { quantity }); set({ cart: res.data.cart }) }
    catch (err) { toast.error(err.response?.data?.message || 'Update failed') }
  },

  removeFromCart: async (productId) => {
    try { const res = await API.delete(`/cart/${productId}`); set({ cart: res.data.cart }); toast.success('Removed') }
    catch { toast.error('Failed to remove') }
  },

  clearCart: async () => {
    try { await API.delete('/cart/clear'); set({ cart: [] }) } catch {}
  },
}))

export const useProductStore = create((set) => ({
  products: [], featured: [], bestSellers: [], product: null,
  total: 0, pages: 1, page: 1, loading: false, error: null,

  fetchProducts: async (params = {}) => {
    set({ loading: true, error: null })
    try {
      const query = new URLSearchParams(params).toString()
      const res = await API.get(`/products?${query}`)
      set({ products: res.data.products, total: res.data.total, pages: res.data.pages, page: res.data.page, loading: false })
    } catch (err) { set({ error: err.response?.data?.message || 'Failed', loading: false }) }
  },

  fetchFeatured: async () => {
    try { const res = await API.get('/products/featured'); set({ featured: res.data.products }) } catch {}
  },

  fetchBestSellers: async () => {
    try { const res = await API.get('/products/bestsellers'); set({ bestSellers: res.data.products }) } catch {}
  },

  fetchProduct: async (id) => {
    set({ loading: true, product: null })
    try { const res = await API.get(`/products/${id}`); set({ product: res.data.product, loading: false }) }
    catch (err) { set({ error: err.response?.data?.message || 'Not found', loading: false }) }
  },
}))

export const useWishlistStore = create((set, get) => ({
  wishlist: [], loading: false,

  fetchWishlist: async () => {
    set({ loading: true })
    try { const res = await API.get('/wishlist'); set({ wishlist: res.data.wishlist, loading: false }) }
    catch { set({ loading: false }) }
  },

  toggleWishlist: async (productId) => {
    try {
      const res = await API.post('/wishlist/toggle', { productId })
      const { action } = res.data
      if (action === 'added') toast.success('Added to wishlist ❤️')
      else { toast.success('Removed from wishlist'); set({ wishlist: get().wishlist.filter(p => p._id !== productId) }) }
      return action
    } catch (err) { toast.error(err.response?.data?.message || 'Failed') }
  },

  isWishlisted: (productId) => get().wishlist.some(p => p._id === productId),
}))
