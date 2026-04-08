import React from 'react'
import ProfileHeader from '../../components/ProfileHeader/ProfileHeader'
import AVATAR_URL from '../../images/profile.png'
import './Account.css'


function Account() {
  return (
    <div className="page account-page">
      <div className="account-page__topbar">
        <h1 className="account-page__title">Account Settings</h1>
      </div>

      <div className="account-page__divider" />

      <ProfileHeader
        name="Marry Doe"
        email="Marry@Gmail.Com"
        avatarUrl={AVATAR_URL}
      />

      

      <div className="account-page__body">
        <p className="account-page__desc">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
          Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
          Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>

      <div className="account-page__divider account-page__divider--dashed" />
    </div>
  )
}

export default Account
