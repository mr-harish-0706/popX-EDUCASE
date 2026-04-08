import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InputField from '../../components/InputField/InputField'
import Button from '../../components/Button/Button'
import './Login.css'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <div className="page login-page">
      <div className="login-page__inner">
        <h1 className="login-page__heading">
          Signin to your<br />PopX account
        </h1>
        <p className="login-page__subtext">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        <div className="login-page__form">
          <InputField
            label="Email Address"
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <InputField
            label="Password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="login-page__action">
          <Button
            label="Login"
            variant="primary"
            disabled={true}
            onClick={() => navigate('/account')}
          />
        </div>
      </div>
    </div>
  )
}

export default Login
