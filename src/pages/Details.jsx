import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import ThemeToggle from '../components/ThemeToggle';
import './Details.css';

const Details = () => {
  const navigate = useNavigate();
  const { selectedItem } = useData();
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });
      videoRef.current.srcObject = mediaStream;
      setStream(mediaStream);
    } catch (err) {
      console.error('Error accessing camera:', err);
      alert('Unable to access camera. Please ensure camera permissions are granted.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0);
    const imageData = canvas.toDataURL('image/png');
    setCapturedImage(imageData);
    stopCamera();
    navigate('/photo-result', { state: { image: imageData } });
  };

  const handleBack = () => {
    stopCamera();
    navigate('/list');
  };

  if (!selectedItem) {
    return (
      <div className="details-container">
        <div className="no-data">
          <p>⚠️ No item selected</p>
          <button onClick={handleBack} className="btn btn-primary">Back to List</button>
        </div>
      </div>
    );
  }

  return (
    <div className="details-container">
      <header className="details-header">
        <button onClick={handleBack} className="btn btn-secondary">← Back</button>
        <h1>📋 Employee Details</h1>
        <ThemeToggle />
      </header>

      <div className="details-content">
        <div className="details-card">
          <h2>👤 Information</h2>
          <div className="details-grid">
            {Object.entries(selectedItem).map(([key, value]) => (
              <div key={key} className="detail-item">
                <span className="detail-label">{key.replace(/_/g, ' ')}</span>
                <span className="detail-value">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="camera-section">
          <h2>📷 Camera</h2>
          <p className="camera-instruction">Take a photo to capture the moment</p>
          
          {!stream && !capturedImage && (
            <button onClick={startCamera} className="btn btn-primary btn-large">
              📷 Open Camera
            </button>
          )}
          
          {stream && (
            <div className="camera-preview">
              <video ref={videoRef} autoPlay playsInline muted></video>
              <div className="camera-controls">
                <button onClick={capturePhoto} className="btn btn-primary">
                  ⏺️ Capture
                </button>
                <button onClick={stopCamera} className="btn btn-secondary">
                  ✖️ Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Details;