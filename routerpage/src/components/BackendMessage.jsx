import { useState } from 'react';
import Products from './Products.jsx';
export default function BackendMessage() {
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setResult('');
    setError('');

    try {
      const response = await fetch('http://127.0.0.1:8000/merge', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ first, second }),
      });

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const data = await response.json();
      setResult(data.merged);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section style={{ padding: '24px', color: '#c2410c' }}>
      <h2 style={{ color: '#c2410c' }}>Merge two strings</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="first">First string:</label>
          <input
            id="first"
            type="text"
            value={first}
            onChange={(event) => setFirst(event.target.value)}
            style={{ border: '1px solid #888', margin: '8px' }}
          />
        </div>

        <div>
          <label htmlFor="second">Second string:</label>
          <input
            id="second"
            type="text"
            value={second}
            onChange={(event) => setSecond(event.target.value)}
            style={{ border: '1px solid #888', margin: '8px' }}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Merging...' : 'Merge'}
        </button>
      </form>
      {result !== '' && <p>Merged result: {result}</p>}
      {error && <p role="alert">{error}</p>}
      <img
        src="http://127.0.0.1:8000/image"
        alt="Daily achievement"
        style={{ maxWidth: '10%', height: 'auto' }}
      />
      <Products />
    </section>
  );
}
