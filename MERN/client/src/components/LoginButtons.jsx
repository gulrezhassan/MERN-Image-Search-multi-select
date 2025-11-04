import React from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginButtons() {
  const { loginUrl } = useAuth()
  return (
    <div className="login-buttons">
      <a className="btn google" href={loginUrl('google')}>Login with Google</a>
      <a className="btn github" href={loginUrl('github')}>Login with GitHub</a>
      <a className="btn facebook" href={loginUrl('facebook')}>Login with Facebook</a>
    </div>
  )
}
