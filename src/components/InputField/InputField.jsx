import React from 'react'
import './InputField.css'

function InputField({ label, type = 'text', placeholder, value, onChange, required = false }) {
  return (
    <div className="input-field">
      <label className="input-field__label">
        {label}{required && <span className="input-field__required">*</span>}
      </label>
      <input
        className="input-field__input"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  )
}

export default InputField
