import { createContext, useContext, useState, useEffect } from 'react';

const PhotoContext = createContext(null);

// Get stored photo
const getStoredPhoto = () => {
  try {
    const stored = localStorage.getItem('capturedPhoto');
    return stored || null;
  } catch {
    return null;
  }
};

export const PhotoProvider = ({ children }) => {
  const [capturedImage, setCapturedImage] = useState(getStoredPhoto);

  // Persist photo
  useEffect(() => {
    if (capturedImage) {
      localStorage.setItem('capturedPhoto', capturedImage);
    } else {
      localStorage.removeItem('capturedPhoto');
    }
  }, [capturedImage]);

  const savePhoto = (image) => {
    setCapturedImage(image);
  };

  const clearPhoto = () => {
    setCapturedImage(null);
  };

  return (
    <PhotoContext.Provider value={{ capturedImage, savePhoto, clearPhoto }}>
      {children}
    </PhotoContext.Provider>
  );
};

export const usePhoto = () => useContext(PhotoContext);