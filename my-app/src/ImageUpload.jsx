import React, { useState } from 'react';

function ImageUpload() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setSelectedImage(e.target.files[0]);
    setResult(null);
    setError('');
  };

  const handleUpload = async () => {
    if (!selectedImage) return;
    setIsLoading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('image', selectedImage);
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
  };

  return (
    <div className="upload-container" style={{ maxWidth: 400, margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h2>Face Recognition Upload</h2>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button
        onClick={handleUpload}
        disabled={isLoading}
        style={{
          marginTop: 10,
          padding: '8px 16px',
          fontSize: '16px',
          cursor: isLoading ? 'not-allowed' : 'pointer',
        }}
      >
        {isLoading ? 'Processing...' : 'Upload & Recognize'}
      </button>
      {error && <p style={{ color: 'red', marginTop: 10 }}>{error}</p>}
      {selectedImage && (
        <div style={{ marginTop: 10 }}>
          <p>Preview:</p>
          <img src={URL.createObjectURL(selectedImage)} alt="preview" width="100%" />
        </div>
      )}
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

export default ImageUpload;
