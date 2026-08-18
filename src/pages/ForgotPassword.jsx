import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Mail, ArrowLeft } from 'lucide-react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import toast from 'react-hot-toast'
import './Auth.css'

export default function ForgotPassword() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = () => {
    setSent(true)
    toast.success('Reset link sent to your email')
  }

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card">
          <div className="auth-card__header">
            <h1 className="auth-card__title">Forgot Password</h1>
            <p className="auth-card__desc">
              {sent ? 'Check your email for the reset link' : 'Enter your email and we\'ll send you a reset link'}
            </p>
          </div>
          {!sent ? (
            <form className="auth-card__form" onSubmit={handleSubmit(onSubmit)}>
              <Input
                label="Email"
                type="email"
                placeholder="john@example.com"
                icon={Mail}
                {...register('email', { required: true })}
                error={errors.email && 'Email is required'}
              />
              <Button type="submit" fullWidth size="lg">Send Reset Link</Button>
            </form>
          ) : (
            <div className="auth-card__success">
              <Mail size={48} />
              <p>We've sent a password reset link to your email. Please check your inbox.</p>
            </div>
          )}
          <p className="auth-card__footer">
            <Link to="/login"><ArrowLeft size={14} /> Back to sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
