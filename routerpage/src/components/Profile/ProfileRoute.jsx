import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/auth.js'
import Profile from './Profile.jsx'

export default function ProfileRoute() {
  const { user, loading, error } = useAuth()

  if (loading) return <p role="status" className="p-8 text-orange-800">Loading your profile...</p>
  if (error && !user) return <p role="alert" className="p-8 text-red-700">{error}</p>

  if (!user) return <Navigate to="/login" replace />

  return <Profile key={user.id} user={user} />
}
