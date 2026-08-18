import { X } from 'lucide-react'
import { useState } from 'react'
import { cn } from '../../utils/cn'
import './AnnouncementBar.css'

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="announcement-bar" role="banner" aria-label="Announcement">
      <div className="container announcement-bar__inner">
        <p className="announcement-bar__text">
          Free shipping on orders over KSh 100 | Use code <strong>TECH360</strong> for 10% off
        </p>
        <button
          className="announcement-bar__close"
          onClick={() => setIsVisible(false)}
          aria-label="Close announcement"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}
