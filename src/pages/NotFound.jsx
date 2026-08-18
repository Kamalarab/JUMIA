import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
import Button from '../components/ui/Button'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="container">
        <div className="not-found__content">
          <span className="not-found__code">404</span>
          <h1 className="not-found__title">Page Not Found</h1>
          <p className="not-found__desc">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="not-found__actions">
            <Button onClick={() => window.history.back()} variant="outline">
              <ArrowLeft size={18} /> Go Back
            </Button>
            <Link to="/">
              <Button>
                <Home size={18} /> Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
