import { useNavigate } from 'react-router-dom';
import { usePhoto } from '../context/PhotoContext';
import './PhotoResult.css';

const PhotoResult = () => {
  const navigate = useNavigate();
  const { capturedImage } = usePhoto();

  const handleBack = () => {
    navigate('/details');
  };

  const handleRetake = () => {
    navigate('/details');
  };

  if (!capturedImage) {
    return (
      <div className="photo-result-container">
        <div className="no-image">
          <p>⚠️ No image captured</p>
          <button onClick={handleBack} className="btn btn-primary">Back to Details</button>
        </div>
      </div>
    );
  }

  return (
    <div className="photo-result-container">
      <header className="photo-result-header">
        <button onClick={handleBack} className="btn btn-secondary">← Back</button>
        <h1>📸 Photo Result</h1>
      </header>

      <div className="photo-result-content">
        <div className="image-container">
          <img src={capturedImage} alt="Captured" className="captured-image" />
        </div>
        
        <div className="photo-actions">
          <button onClick={handleRetake} className="btn btn-primary">
            🔄 Retake Photo
          </button>
          <button onClick={handleBack} className="btn btn-secondary">
            👈 Back to Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhotoResult;