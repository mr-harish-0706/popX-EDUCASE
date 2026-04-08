import React from 'react'
import './Button.css'

function Button({ label, onClick, variant = 'primary', disabled = false, fullWidth = true }) {
  return (
    <button
      className={`btn btn--${variant}${disabled ? ' btn--disabled' : ''}${fullWidth ? ' btn--full' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  )
}

export default Button
