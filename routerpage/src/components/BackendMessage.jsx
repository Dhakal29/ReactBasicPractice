import { useState } from 'react';
import Products from './Products.jsx';
import { API_URL } from '../api.js';
export default function BackendMessage() {
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [cookieMessage, setCookieMessage] = useState('');
  const [cookieError, setCookieError] = useState('');

  async function saveCookie() {
    setCookieMessage('');
    setCookieError('');
    try {
      const response = await fetch(`${API_URL}/cookies/demo`, {
        method: 'POST',
      });
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }
      const data = await response.json();
      console.log('Save cookie:', data);
      setCookieMessage(data.message);
    } catch (err) {
      setCookieError(err.message);
    }
  }

  async function readCookie() {
    setCookieMessage('');
    setCookieError('');
    try {
      const response = await fetch(`${API_URL}/cookies/demo`);
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }
      const data = await response.json();
      console.log('Read cookie:', data);
      setCookieMessage(data.ads_id === null ? 'No demo cookie found. Click Save Cookie first.' : `Cookie value: ${data.ads_id}`);
    } catch (err) {
      setCookieError(err.message);
    }
  }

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
      <button type="button" onClick={saveCookie}>
        Save Cookie
      </button>
      <button type="button" onClick={readCookie}>
        Read Cookie
      </button>
      {cookieMessage && <p role="status">{cookieMessage}</p>}
      {cookieError && <p role="alert">{cookieError}</p>}
    </section>
  );
}
