import { useState } from 'react'
import useAuthStore from '../../store/authStore'
import API from '../../utils/axios'
import SellerLayout from '../../components/seller/SellerLayout'
import toast from 'react-hot-toast'
import { FiSave, FiLock, FiZap } from 'react-icons/fi'

export default function SellerProfile() {
  const { user, updateUser } = useAuthStore()
  const [tab,    setTab]    = useState('profile')
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    name:            user?.name            || '',
    phone:           user?.phone           || '',
    shopName:        user?.shopName        || '',
    shopDescription: user?.shopDescription || '',
    address: {
      city:   user?.address?.city   || '',
      state:  user?.address?.state  || '',
      street: user?.address?.street || '',
    },
  })
  const [pwForm, setPw] = useState({ currentPassword:'', newPassword:'', confirm:'' })
  const up = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const saveProfile = async (e) => {
    e.preventDefault(); setSaving(true)
    try {
      const res = await API.put('/user/profile', form)
      updateUser(res.data.user)
      toast.success('Profile updated!')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed') }
    finally { setSaving(false) }
  }

  const savePassword = async (e) => {
    e.preventDefault()
    if (pwForm.newPassword !== pwForm.confirm) { toast.error('Passwords do not match'); return }
    setSaving(true)
    try {
      await API.put('/auth/password', { currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword })
      toast.success('Password changed!')
      setPw({ currentPassword:'', newPassword:'', confirm:'' })
    } catch (err) { toast.error(err.response?.data?.message || 'Failed') }
    finally { setSaving(false) }
  }

  return (
    <SellerLayout>
      <div className="max-w-2xl space-y-6 page-enter">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-white">Seller Profile</h1>

        <div className="flex gap-2 border-b border-navy-700/30">
          {[['profile','Profile & Shop'],['password','Password']].map(([v,l]) => (
            <button key={v} onClick={() => setTab(v)}
              className={`px-5 py-2.5 text-sm font-medium border-b-2 -mb-px transition-all ${
                tab === v ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-navy-400 hover:text-navy-200'
              }`}>{l}</button>
          ))}
        </div>

        {tab === 'profile' && (
          <div className="card p-6 border-navy-700/50 animate-fade-in">
            {/* Shop badge */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-navy-700/30">
              <div className="w-16 h-16 rounded-2xl bg-cyan-gradient flex items-center justify-center shadow-cyan-md">
                <FiZap size={24} className="text-navy-950"/>
              </div>
              <div>
                <p className="font-bold text-white text-lg">{user?.shopName || user?.name}</p>
                <p className="text-navy-400 text-sm">{user?.email}</p>
                <span className="badge bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs mt-1">Seller</span>
              </div>
            </div>

            <form onSubmit={saveProfile} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-navy-400 mb-1.5 block">Full Name</label>
                  <input className="input-field" value={form.name} onChange={e => up('name', e.target.value)}/>
                </div>
                <div>
                  <label className="text-xs font-medium text-navy-400 mb-1.5 block">Phone</label>
                  <input className="input-field" value={form.phone} onChange={e => up('phone', e.target.value)}/>
                </div>
                <div>
                  <label className="text-xs font-medium text-navy-400 mb-1.5 block">Shop / Brand Name</label>
                  <input className="input-field" value={form.shopName} onChange={e => up('shopName', e.target.value)}/>
                </div>
                <div>
                  <label className="text-xs font-medium text-navy-400 mb-1.5 block">City</label>
                  <input className="input-field" value={form.address.city}
                    onChange={e => up('address', { ...form.address, city: e.target.value })}/>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-navy-400 mb-1.5 block">Shop Description</label>
                <textarea rows={3} className="input-field resize-none"
                  placeholder="Tell buyers about your tech brand..."
                  value={form.shopDescription} onChange={e => up('shopDescription', e.target.value)}/>
              </div>
              <button type="submit" disabled={saving}
                className="btn-primary flex items-center gap-2 disabled:opacity-60">
                <FiSave size={15}/>{saving ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        )}

        {tab === 'password' && (
          <div className="card p-6 border-navy-700/50 animate-fade-in">
            <form onSubmit={savePassword} className="space-y-4 max-w-sm">
              {[['currentPassword','Current Password'],['newPassword','New Password'],['confirm','Confirm Password']].map(([f,l]) => (
                <div key={f}>
                  <label className="text-xs font-medium text-navy-400 mb-1.5 block">{l}</label>
                  <input type="password" required className="input-field"
                    value={pwForm[f]} onChange={e => setPw(p => ({ ...p, [f]: e.target.value }))}/>
                </div>
              ))}
              <button type="submit" disabled={saving}
                className="btn-primary flex items-center gap-2 disabled:opacity-60">
                <FiLock size={15}/>{saving ? 'Updating...' : 'Change Password'}
              </button>
            </form>
          </div>
        )}
      </div>
    </SellerLayout>
  )
}
