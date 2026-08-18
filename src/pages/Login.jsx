import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Eye, EyeOff, LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import toast from 'react-hot-toast'
import './Auth.css'

export default function Login() {
  const { login, isLoading } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    const success = await login(data.email, data.password)
    if (success) {
      toast.success('Welcome back!')
      navigate('/')
    } else {
      toast.error('Invalid credentials')
    }
  }

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card">
          <div className="auth-card__header">
            <h1 className="auth-card__title">Sign In</h1>
            <p className="auth-card__desc">Welcome back to Tech360</p>
          </div>
          <form className="auth-card__form" onSubmit={handleSubmit(onSubmit)}>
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
              placeholder="Enter your password"
              rightIcon={showPassword ? EyeOff : Eye}
              onRightIconClick={() => setShowPassword(!showPassword)}
              {...register('password', { required: true })}
              error={errors.password && 'Password is required'}
            />
            <div className="auth-card__actions">
              <Link to="/forgot-password" className="auth-card__link">Forgot password?</Link>
            </div>
            <Button type="submit" fullWidth size="lg" loading={isLoading}>
              <LogIn size={18} /> Sign In
            </Button>
          </form>
          <p className="auth-card__footer">
            Don't have an account? <Link to="/register">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
