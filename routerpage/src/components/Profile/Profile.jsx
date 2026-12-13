import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Profile({ user = {}, onSave }) {
  const [profile, setProfile] = useState({
    name: user.name || '',
    email: user.email || '',
    bio: user.bio || '',
  })
  const [draft, setDraft] = useState(profile)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const initials = profile.name.trim().split(/\s+/).filter(Boolean)
    .slice(0, 2).map((part) => part[0]).join('').toUpperCase() || '?'
  const inputClass = 'mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-orange-700 focus:ring-2 focus:ring-orange-200 disabled:bg-gray-50 disabled:text-gray-600'

  function updateDraft(event) {
    setDraft({ ...draft, [event.target.name]: event.target.value })
  }

  async function handleSave(event) {
    event.preventDefault()
    setMessage('')
    setError('')
    const updated = { ...draft, name: draft.name.trim(), bio: draft.bio.trim() }
    if (!updated.name) {
      setError('Please enter your name.')
      return
    }
    setSaving(true)
    try {
      if (onSave) await onSave(updated)
      setProfile(updated)
      setDraft(updated)
      setEditing(false)
      setMessage(onSave ? 'Profile saved.' : 'Profile updated for this visit. Database saving is not connected yet.')
    } catch (err) {
      setError(err.message || 'Could not save your profile.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="flex flex-1 justify-center bg-orange-50 px-4 py-12 sm:py-16">
      <section aria-labelledby="profile-heading" className="w-full max-w-2xl overflow-hidden rounded-2xl border border-orange-100 bg-white text-left shadow-sm">
        <div className="h-24 bg-orange-700" />
        <div className="px-6 pb-8 sm:px-8">
          <div aria-label="Profile initials" className="relative -mt-10 mb-4 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-orange-100 text-2xl font-semibold text-orange-800">
            {initials}
          </div>
          <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 id="profile-heading" style={{ color: '#111827', fontSize: '30px', margin: '0 0 8px', letterSpacing: '-0.5px' }}>
                {profile.name || 'Your profile'}
              </h1>
              <p className="text-sm text-gray-600">{profile.email || 'Customize your profile details below.'}</p>
            </div>
            {!editing && (
              <button type="button" onClick={() => { setEditing(true); setMessage(''); setError('') }} className="rounded-lg bg-orange-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-orange-800 focus:outline-none focus:ring-4 focus:ring-orange-300">
                Edit profile
              </button>
            )}
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label htmlFor="profile-name" className="text-sm font-medium text-gray-800">Full name</label>
              <input id="profile-name" name="name" autoComplete="name" value={draft.name} onChange={updateDraft} disabled={!editing || saving} required maxLength={100} className={inputClass} placeholder="Your full name" />
            </div>
            <div>
              <label htmlFor="profile-email" className="text-sm font-medium text-gray-800">Email address</label>
              <input id="profile-email" type="email" value={profile.email} readOnly className={inputClass} aria-describedby="profile-email-hint" placeholder="Your account email" />
              <p id="profile-email-hint" className="mt-2 text-xs text-gray-500">Your email comes from your account and cannot be edited here.</p>
            </div>
            <div>
              <label htmlFor="profile-bio" className="text-sm font-medium text-gray-800">About you</label>
              <textarea id="profile-bio" name="bio" value={draft.bio} onChange={updateDraft} disabled={!editing || saving} rows={4} maxLength={300} className={inputClass} placeholder="Share a little about yourself." />
              <p className="mt-2 text-right text-xs text-gray-500">{draft.bio.length}/300 characters</p>
            </div>
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            {message && <p role="status" className="rounded-lg bg-orange-50 p-3 text-sm text-orange-900">{message}</p>}
            {editing && (
              <div className="flex flex-wrap gap-3">
                <button type="submit" disabled={saving} className="rounded-lg bg-orange-700 px-5 py-3 text-sm font-medium text-white hover:bg-orange-800 focus:outline-none focus:ring-4 focus:ring-orange-300 disabled:opacity-60">
                  {saving ? 'Saving...' : 'Save changes'}
                </button>
                <button type="button" disabled={saving} onClick={() => { setDraft(profile); setEditing(false); setError('') }} className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50">
                  Cancel
                </button>
              </div>
            )}
          </form>
          <Link to="/" className="mt-8 inline-block text-sm font-medium text-orange-700 hover:underline">Back to home</Link>
        </div>
      </section>
    </main>
  )
}
