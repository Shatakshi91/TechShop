import { useState } from 'react'
import useAuthStore from '../../store/authStore'
import API from '../../utils/axios'
import toast from 'react-hot-toast'
import { FiSave, FiLock, FiZap } from 'react-icons/fi'
import useSEO from '../../hooks/useSEO'

export default function ProfilePage() {
  useSEO({
    title: 'My Profile',
    description: 'View and update your TechShop account details.'
  })

  const { user, updateUser } = useAuthStore()
  const [tab, setTab]     = useState('profile')
  const [saving, setSaving] = useState(false)
  const [profile, setProfile] = useState({
    name: user?.name||'', phone: user?.phone||'',
    address: { street: user?.address?.street||'', city: user?.address?.city||'', state: user?.address?.state||'', pincode: user?.address?.pincode||'' },
  })
  const [pwForm, setPw] = useState({ currentPassword:'', newPassword:'', confirm:'' })

  const saveProfile = async (e) => {
    e.preventDefault(); setSaving(true)
    try { const res = await API.put('/user/profile', profile); updateUser(res.data.user); toast.success('Profile updated!') }
    catch (err) { toast.error(err.response?.data?.message||'Failed') }
    finally { setSaving(false) }
  }

  const savePassword = async (e) => {
    e.preventDefault()
    if (pwForm.newPassword !== pwForm.confirm) { toast.error('Passwords do not match'); return }
    setSaving(true)
    try { await API.put('/auth/password', { currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword }); toast.success('Password changed!'); setPw({currentPassword:'',newPassword:'',confirm:''}) }
    catch (err) { toast.error(err.response?.data?.message||'Failed') }
    finally { setSaving(false) }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 page-enter">
      <h1 className="font-display text-3xl font-bold text-white mb-8">My Profile</h1>
      <div className="flex gap-2 mb-6 border-b border-navy-700/30">
        {[['profile','Profile'],['password','Password']].map(([v,l]) => (
          <button key={v} onClick={() => setTab(v)}
            className={`px-5 py-2.5 text-sm font-medium border-b-2 -mb-px transition-all ${
              tab===v ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-navy-400 hover:text-navy-200'
            }`}>{l}</button>
        ))}
      </div>

      {tab === 'profile' && (
        <div className="card p-6 border-navy-700/50 animate-fade-in">
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-navy-700/30">
            <div className="w-16 h-16 rounded-2xl bg-cyan-gradient flex items-center justify-center text-navy-950 text-2xl font-bold shadow-cyan-md">
              {user?.name[0].toUpperCase()}
            </div>
            <div>
              <p className="font-bold text-white text-lg">{user?.name}</p>
              <p className="text-navy-400 text-sm">{user?.email}</p>
              <span className="badge bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs mt-1 capitalize">{user?.role}</span>
            </div>
          </div>
          <form onSubmit={saveProfile} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              {[['name','Full Name',profile.name,v=>setProfile(p=>({...p,name:v}))],
                ['phone','Phone',profile.phone,v=>setProfile(p=>({...p,phone:v}))],
                ['street','Street',profile.address.street,v=>setProfile(p=>({...p,address:{...p.address,street:v}}))],
                ['city','City',profile.address.city,v=>setProfile(p=>({...p,address:{...p.address,city:v}}))],
                ['state','State',profile.address.state,v=>setProfile(p=>({...p,address:{...p.address,state:v}}))],
                ['pincode','Pincode',profile.address.pincode,v=>setProfile(p=>({...p,address:{...p.address,pincode:v}}))]
              ].map(([k,l,val,fn]) => (
                <div key={k}>
                  <label className="text-xs font-medium text-navy-400 mb-1.5 block">{l}</label>
                  <input className="input-field" value={val} onChange={e=>fn(e.target.value)}/>
                </div>
              ))}
            </div>
            <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 disabled:opacity-60">
              <FiSave size={15}/>{saving?'Saving...':'Save Changes'}
            </button>
          </form>
        </div>
      )}

      {tab === 'password' && (
        <div className="card p-6 border-navy-700/50 animate-fade-in">
          <form onSubmit={savePassword} className="space-y-4 max-w-sm">
            {[['currentPassword','Current Password'],['newPassword','New Password'],['confirm','Confirm New Password']].map(([f,l]) => (
              <div key={f}>
                <label className="text-xs font-medium text-navy-400 mb-1.5 block">{l}</label>
                <input type="password" required className="input-field" value={pwForm[f]} onChange={e=>setPw(p=>({...p,[f]:e.target.value}))}/>
              </div>
            ))}
            <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 disabled:opacity-60">
              <FiLock size={15}/>{saving?'Updating...':'Change Password'}
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
