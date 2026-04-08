import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import './Welcome.css'

function Welcome() {
  const navigate = useNavigate()

  return (
    <div className="page welcome-page">
      

      <div className="welcome-page__content">
        <h1 className="welcome-page__heading">
          Welcome to PopX
        </h1>
        <p className="welcome-page__desc">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
        <div className="welcome-page__actions">
          <Button
            label="Create Account"
            variant="primary"
            onClick={() => navigate('/register')}
          />
          <Button
            label="Already Registered? Login"
            variant="secondary"
            onClick={() => navigate('/login')}
          />
        </div>
      </div>
    </div>
  )
}

export default Welcome
