import { useState } from 'react';
import { API_URL } from '../api.js';

export default function UserLookup() {
  const [email, setEmail] = useState('');
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setUser(null);

    try {
      const response = await fetch(
        `${API_URL}/users/by-email?email=${encodeURIComponent(email.trim())}`,
        {
          method: 'GET',
          credentials: 'include',
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Could not retrieve user.');
      }

      setUser(data);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <label htmlFor="lookup-email">Email address</label>
        <input
          id="lookup-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <button type="submit">Get user</button>
      </form>

      {error && <p role="alert">{error}</p>}

      {user && (
        <div>
        <p>User ID: {user.id}</p>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
    </section>
  );
}
