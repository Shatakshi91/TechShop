import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiShoppingCart, FiPackage, FiZap } from 'react-icons/fi'
import useSEO from '../../hooks/useSEO'

export default function RegisterPage() {
  useSEO({
    title: 'Register',
    description: 'Create a TechShop buyer or seller account today.'
  })

  const [form, setForm] = useState({ name:'', email:'', password:'', role:'buyer', shopName:'', shopDescription:'' })
  const [showPw, setShowPw] = useState(false)
  const { register, loading } = useAuthStore()
  const navigate = useNavigate()
  const up = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await register(form)
    if (res.success) navigate(res.role === 'seller' ? '/seller/dashboard' : '/')
  }

  return (
    <div className="min-h-screen bg-hero-gradient grid-pattern flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-slide-up">
          <div className="w-14 h-14 rounded-2xl bg-cyan-gradient mx-auto mb-4 flex items-center justify-center shadow-cyan-md">
            <FiZap size={24} className="text-navy-950"/>
          </div>
          <h1 className="font-display text-3xl font-bold text-white">Join TechShop</h1>
          <p className="text-navy-400 mt-2">Create your free account today</p>
        </div>

        <div className="glass p-8 animate-fade-in border-cyan-500/10">
          {/* Role selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { value:'buyer',  icon:FiShoppingCart, label:'I want to Buy',  sub:'Browse & order products' },
              { value:'seller', icon:FiPackage,       label:'I want to Sell', sub:'List & sell products' },
            ].map(({ value, icon:Icon, label, sub }) => (
              <button key={value} type="button" onClick={() => up('role', value)}
                className={`p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                  form.role === value
                    ? 'border-cyan-500/50 bg-cyan-500/10 shadow-cyan-sm'
                    : 'border-navy-600/50 hover:border-cyan-500/20'
                }`}>
                <Icon size={20} className={`mb-2 ${form.role === value ? 'text-cyan-400' : 'text-navy-400'}`}/>
                <p className={`font-semibold text-sm ${form.role === value ? 'text-cyan-300' : 'text-navy-200'}`}>{label}</p>
                <p className="text-xs text-navy-500 mt-0.5">{sub}</p>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-navy-300 mb-1.5 block">Full Name</label>
              <div className="relative">
                <FiUser size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400"/>
                <input required className="input-field pl-11" placeholder="Your name"
                  value={form.name} onChange={e => up('name', e.target.value)}/>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-navy-300 mb-1.5 block">Email Address</label>
              <div className="relative">
                <FiMail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400"/>
                <input type="email" required className="input-field pl-11" placeholder="you@example.com"
                  value={form.email} onChange={e => up('email', e.target.value)}/>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-navy-300 mb-1.5 block">Password</label>
              <div className="relative">
                <FiLock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400"/>
                <input type={showPw?'text':'password'} required minLength={6}
                  className="input-field pl-11 pr-11" placeholder="Min 6 characters"
                  value={form.password} onChange={e => up('password', e.target.value)}/>
                <button type="button" onClick={()=>setShowPw(v=>!v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-400 hover:text-cyan-400 transition-colors">
                  {showPw ? <FiEyeOff size={15}/> : <FiEye size={15}/>}
                </button>
              </div>
            </div>

            {form.role === 'seller' && (
              <>
                <div>
                  <label className="text-xs font-medium text-navy-300 mb-1.5 block">Shop / Brand Name</label>
                  <input className="input-field" placeholder="Your tech brand name"
                    value={form.shopName} onChange={e => up('shopName', e.target.value)}/>
                </div>
                <div>
                  <label className="text-xs font-medium text-navy-300 mb-1.5 block">Shop Description</label>
                  <textarea rows={2} className="input-field resize-none" placeholder="Tell buyers about your tech brand..."
                    value={form.shopDescription} onChange={e => up('shopDescription', e.target.value)}/>
                </div>
              </>
            )}

            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3.5 text-base disabled:opacity-60 mt-2">
              {loading ? 'Creating Account...' : 'Create Account ⚡'}
            </button>
          </form>
          <div className="mt-6 pt-6 border-t border-navy-700/30 text-center">
            <p className="text-navy-400 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="text-cyan-400 font-semibold hover:text-cyan-300">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
