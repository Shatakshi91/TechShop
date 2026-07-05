import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
import { FiMail, FiLock, FiEye, FiEyeOff, FiZap } from 'react-icons/fi'
import useSEO from '../../hooks/useSEO'

export default function LoginPage() {
  useSEO({
    title: 'Login',
    description: 'Sign in to your TechShop account to manage your orders, cart, and wishlist.'
  })

  const [form, setForm]     = useState({ email:'', password:'' })
  const [showPw, setShowPw] = useState(false)
  const { login, loading }  = useAuthStore()
  const navigate            = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await login(form)
    if (res.success) navigate(res.role === 'seller' ? '/seller/dashboard' : '/')
  }

  return (
    <div className="min-h-screen bg-hero-gradient grid-pattern flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-slide-up">
          <div className="w-14 h-14 rounded-2xl bg-cyan-gradient mx-auto mb-4 flex items-center justify-center shadow-cyan-md">
            <FiZap size={24} className="text-navy-950"/>
          </div>
          <h1 className="font-display text-3xl font-bold text-white">Welcome Back</h1>
          <p className="text-navy-400 mt-2">Sign in to your TechShop account</p>
        </div>

        <div className="glass p-8 animate-fade-in border-cyan-500/10">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-xs font-medium text-navy-300 mb-1.5 block">Email Address</label>
              <div className="relative">
                <FiMail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400"/>
                <input type="email" required className="input-field pl-11" placeholder="you@example.com"
                  value={form.email} onChange={e => setForm(f=>({...f,email:e.target.value}))}/>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-navy-300 mb-1.5 block">Password</label>
              <div className="relative">
                <FiLock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400"/>
                <input type={showPw?'text':'password'} required className="input-field pl-11 pr-11"
                  placeholder="Min 6 characters" value={form.password} onChange={e => setForm(f=>({...f,password:e.target.value}))}/>
                <button type="button" onClick={()=>setShowPw(v=>!v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-400 hover:text-cyan-400 transition-colors">
                  {showPw ? <FiEyeOff size={15}/> : <FiEye size={15}/>}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3.5 text-base disabled:opacity-60 mt-2">
              {loading ? 'Signing in...' : 'Sign In ⚡'}
            </button>
          </form>
          <div className="mt-6 pt-6 border-t border-navy-700/30 text-center">
            <p className="text-navy-400 text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="text-cyan-400 font-semibold hover:text-cyan-300">Create one free</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
