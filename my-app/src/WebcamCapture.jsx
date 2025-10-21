import React, { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';

function WebcamCapture() {
  const webcamRef = useRef(null);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const capture = useCallback(async () => {
    if (!webcamRef.current) return;
    setIsLoading(true);
    setError('');
    setResult(null);

    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      setError('Could not capture image from webcam');
      setIsLoading(false);
      return;
    }

    // Convert base64 to Blob
    const base64Response = await fetch(imageSrc);
    const blob = await base64Response.blob();

    const formData = new FormData();
    formData.append('image', blob, 'webcam.jpg');

    try {
      const res = await fetch('http://127.0.0.1:5000/recognize', {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) throw new Error('Recognition failed');
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [webcamRef]);

  return (
    <div style={{ maxWidth: 400, margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h2>Face Recognition Webcam</h2>
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        width="100%"
        videoConstraints={{ facingMode: 'user' }}
      />
      <button
        onClick={capture}
        disabled={isLoading}
        style={{
          marginTop: 10,
          padding: '8px 16px',
          fontSize: '16px',
          cursor: isLoading ? 'not-allowed' : 'pointer',
        }}
      >
        {isLoading ? 'Processing...' : 'Capture & Recognize'}
      </button>
      {error && <p style={{ color: 'red', marginTop: 10 }}>{error}</p>}

      {result && (
        <div style={{ marginTop: 10, textAlign: 'left' }}>
          {result.results.map((person, idx) => (
            <div key={idx} style={{ marginBottom: 15, padding: 10, border: '1px solid #ccc', borderRadius: 8 }}>
              <h3>{person.name}</h3>
              <p><strong>Age:</strong> {person.details.age || 'N/A'}</p>
              <p><strong>Email:</strong> {person.details.email || 'N/A'}</p>
              <p><strong>Phone:</strong> {person.details.phone || 'N/A'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default WebcamCapture;
