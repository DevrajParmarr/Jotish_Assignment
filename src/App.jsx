import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import List from './pages/List';
import Details from './pages/Details';
import PhotoResult from './pages/PhotoResult';
import BarGraph from './pages/BarGraph';
import MapView from './pages/MapView';
import './App.css';

// Protected Route wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/" />;
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/list" element={
        <ProtectedRoute>
          <List />
        </ProtectedRoute>
      } />
      <Route path="/details" element={
        <ProtectedRoute>
          <Details />
        </ProtectedRoute>
      } />
      <Route path="/photo-result" element={
        <ProtectedRoute>
          <PhotoResult />
        </ProtectedRoute>
      } />
      <Route path="/bargraph" element={
        <ProtectedRoute>
          <BarGraph />
        </ProtectedRoute>
      } />
      <Route path="/map" element={
        <ProtectedRoute>
          <MapView />
        </ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
