import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Mail, Phone, MapPin, Package, Heart, LogOut, ChevronRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import toast from 'react-hot-toast'
import './Profile.css'

export default function Profile() {
  const { user, isAuthenticated, logout, updateProfile } = useAuth()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user?.name || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [saving, setSaving] = useState(false)

  if (!isAuthenticated) {
    navigate('/login')
    return null
  }

  const handleSave = async () => {
    setSaving(true)
    await updateProfile({ name, phone })
    setSaving(false)
    setEditing(false)
    toast.success('Profile updated')
  }

  const handleLogout = () => {
    logout()
    navigate('/')
    toast.success('Signed out')
  }

  return (
    <div className="profile-page">
      <div className="container">
        <h1 className="profile-page__title">My Account</h1>

        <div className="profile__layout">
          <div className="profile__sidebar">
            <div className="profile__avatar-section">
              <div className="profile__avatar">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <h3>{user?.name}</h3>
              <p>{user?.email}</p>
            </div>
            <nav className="profile__nav">
              <button className="profile__nav-item profile__nav-item--active">
                <User size={18} /> Profile
              </button>
              <button className="profile__nav-item" onClick={() => navigate('/orders')}>
                <Package size={18} /> Orders
              </button>
              <button className="profile__nav-item" onClick={() => navigate('/wishlist')}>
                <Heart size={18} /> Wishlist
              </button>
              <button className="profile__nav-item profile__nav-item--danger" onClick={handleLogout}>
                <LogOut size={18} /> Sign Out
              </button>
            </nav>
          </div>

          <div className="profile__content">
            <div className="profile__section">
              <div className="profile__section-header">
                <h2>Personal Information</h2>
                {!editing && (
                  <button className="profile__edit-btn" onClick={() => setEditing(true)}>Edit</button>
                )}
              </div>
              {editing ? (
                <div className="profile__form">
                  <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
                  <Input label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  <div className="profile__form-actions">
                    <Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
                    <Button onClick={handleSave} loading={saving}>Save Changes</Button>
                  </div>
                </div>
              ) : (
                <div className="profile__details">
                  <div className="profile__detail">
                    <Mail size={18} />
                    <div>
                      <span>Email</span>
                      <strong>{user?.email}</strong>
                    </div>
                  </div>
                  <div className="profile__detail">
                    <Phone size={18} />
                    <div>
                      <span>Phone</span>
                      <strong>{user?.phone || 'Not set'}</strong>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="profile__section">
              <div className="profile__section-header">
                <h2>Saved Addresses</h2>
              </div>
              {user?.addresses?.map(addr => (
                <div key={addr.id} className="profile__address">
                  <div className="profile__address-header">
                    <MapPin size={18} />
                    <strong>{addr.label}</strong>
                    {addr.isDefault && <span className="profile__address-default">Default</span>}
                  </div>
                  <p>{addr.street}, {addr.city}, {addr.state} {addr.zip}</p>
                </div>
              ))}
            </div>

            <div className="profile__section">
              <div className="profile__section-header">
                <h2>Recent Orders</h2>
                <button className="profile__view-all" onClick={() => navigate('/orders')}>
                  View All <ChevronRight size={14} />
                </button>
              </div>
              <p className="profile__empty">No orders yet.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
