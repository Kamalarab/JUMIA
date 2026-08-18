import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Eye, EyeOff, UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import toast from 'react-hot-toast'
import './Auth.css'

export default function Register() {
  const { register: registerUser, isLoading } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const { register, handleSubmit, formState: { errors }, watch } = useForm()

  const onSubmit = async (data) => {
    await registerUser({ name: data.name, email: data.email })
    toast.success('Account created! Welcome to Tech360')
    navigate('/')
  }

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card">
          <div className="auth-card__header">
            <h1 className="auth-card__title">Create Account</h1>
            <p className="auth-card__desc">Join Tech360 and start shopping</p>
          </div>
          <form className="auth-card__form" onSubmit={handleSubmit(onSubmit)}>
            <Input
              label="Full Name"
              placeholder="John Doe"
              {...register('name', { required: true })}
              error={errors.name && 'Name is required'}
            />
            <Input
              label="Email"
              type="email"
              placeholder="john@example.com"
              {...register('email', { required: true })}
              error={errors.email && 'Email is required'}
            />
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a password"
              rightIcon={showPassword ? EyeOff : Eye}
              onRightIconClick={() => setShowPassword(!showPassword)}
              {...register('password', { required: true, minLength: 6 })}
              error={errors.password && 'Password must be at least 6 characters'}
            />
            <Button type="submit" fullWidth size="lg" loading={isLoading}>
              <UserPlus size={18} /> Create Account
            </Button>
          </form>
          <p className="auth-card__footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
