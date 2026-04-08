import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InputField from '../../components/InputField/InputField'
import Button from '../../components/Button/Button'
import RadioGroup from '../../components/RadioGroup/RadioGroup'
import './Register.css'

function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  })

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleAgency = (value) => {
    setForm((prev) => ({ ...prev, isAgency: value }))
  }

  return (
    <div className="page register-page">
      <div className="register-page__inner">
        <h1 className="register-page__heading">
          Create your<br />PopX account
        </h1>

        <div className="register-page__form">
          <InputField
            label="Full Name"
            type="text"
            placeholder="Marry Doe"
            value={form.fullName}
            onChange={handleChange('fullName')}
            required
          />
          <InputField
            label="Phone number"
            type="tel"
            placeholder="Marry Doe"
            value={form.phone}
            onChange={handleChange('phone')}
            required
          />
          <InputField
            label="Email address"
            type="email"
            placeholder="Marry Doe"
            value={form.email}
            onChange={handleChange('email')}
            required
          />
          <InputField
            label="Password"
            type="password"
            placeholder="Marry Doe"
            value={form.password}
            onChange={handleChange('password')}
            required
          />
          <InputField
            label="Company name"
            type="text"
            placeholder="Marry Doe"
            value={form.company}
            onChange={handleChange('company')}
          />

          <RadioGroup
            label="Are you an Agency?"
            required
            options={[
              { value: 'yes', label: 'Yes' },
              { value: 'no', label: 'No' },
            ]}
            selected={form.isAgency}
            onChange={handleAgency}
          />
        </div>

        <div className="register-page__action">
          <Button
            label="Create Account"
            variant="primary"
            onClick={() => navigate('/account')}
          />
        </div>
      </div>
    </div>
  )
}

export default Register
