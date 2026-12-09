import { useEffect, useState } from 'react';
export default function BackendMessage() {
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    async function loadMessage() {
      try {
        const response = await fetch('http://127.0.0.1:8000/');

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();
        setMessage(data.Hello);
      } catch (error) {
        setMessage(`Error: ${error.message}`);
      }
    }

    loadMessage();
  }, []);

  return <h2>Backend says: {message}</h2>;
}