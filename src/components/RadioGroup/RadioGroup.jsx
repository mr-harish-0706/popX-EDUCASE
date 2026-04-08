import React from 'react'
import './RadioGroup.css'

function RadioGroup({ label, options, selected, onChange, required = false }) {
  return (
    <div className="radio-group">
      <p className="radio-group__label">
        {label}{required && <span className="radio-group__required">*</span>}
      </p>
      <div className="radio-group__options">
        {options.map((option) => (
          <label key={option.value} className="radio-group__option">
            <input
              type="radio"
              name="radio-group"
              value={option.value}
              checked={selected === option.value}
              onChange={() => onChange(option.value)}
              className="radio-group__input"
            />
            <span className="radio-group__custom-radio">
              {selected === option.value && <span className="radio-group__dot" />}
            </span>
            <span className="radio-group__text">{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

export default RadioGroup
