import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/auth.js'
import Profile from './Profile.jsx'

export default function ProfileRoute() {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />

  return <Profile key={user.id} user={user} />
}
