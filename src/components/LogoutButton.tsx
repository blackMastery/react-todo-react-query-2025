import { useState } from 'react'

interface LogoutButtonProps {
  onLogout?: () => void
  className?: string
}

export function LogoutButton({ onLogout, className = '' }: LogoutButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false)

  const handleLogoutClick = () => {
    if (!isConfirming) {
      setIsConfirming(true)
      // Auto-reset confirmation state after 3 seconds
      setTimeout(() => setIsConfirming(false), 3000)
      return
    }

    // Perform logout
    if (onLogout) {
      onLogout()
    } else {
      // Default logout behavior - clear local storage and reload
      localStorage.clear()
      sessionStorage.clear()
      window.location.reload()
    }
    setIsConfirming(false)
  }

  const handleCancel = () => {
    setIsConfirming(false)
  }

  return (
    <div className={`relative ${className}`}>
      {!isConfirming ? (
        <button
          onClick={handleLogoutClick}
          className="btn btn-danger group relative overflow-hidden"
          title="Logout"
        >
          <svg 
            className="w-4 h-4 transition-transform group-hover:rotate-12" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" 
            />
          </svg>
          <span className="hidden sm:inline">Logout</span>
        </button>
      ) : (
        <div className="flex gap-2 animate-fade-in">
          <button
            onClick={handleLogoutClick}
            className="btn btn-danger text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Confirm
          </button>
          <button
            onClick={handleCancel}
            className="btn btn-secondary text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Cancel
          </button>
        </div>
      )}
    </div>
  )
}
