import { useNavigate } from 'react-router-dom';
import { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useData } from '../context/DataContext';
import './MapView.css';

// Fix for default marker icons in Leaflet
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Indian city positions
const indianCities = [
  [19.0760, 72.8777],  // Mumbai
  [12.9716, 77.5946],  // Bangalore
  [28.6139, 77.2090],  // Delhi
  [17.3850, 78.4867],  // Hyderabad
  [13.0827, 80.2707],  // Chennai
  [18.5204, 73.8567],  // Pune
  [22.5726, 88.3639],  // Kolkata
  [9.9312, 76.2673],   // Kochi
  [23.0225, 72.5714],  // Ahmedabad
  [15.3173, 75.7139],  // Hubli
  [17.6595, 75.9060],  // Solapur
  [13.1148, 80.2945],  // Chennai North
  [19.1949, 72.9754],  // Thane
  [23.1793, 75.7849],  // Ujjain
  [12.2958, 76.6394]   // Mysore
];

// Deterministic position based on index
const getPosition = (index) => {
  const pos = indianCities[index % indianCities.length];
  const offset = (index % 5) * 0.5;
  return [pos[0] + offset, pos[1] + offset];
};

const MapView = () => {
  const navigate = useNavigate();
  const { data, loading } = useData();

  // India center
  const defaultCenter = [20.5937, 78.9629];
  const defaultZoom = 5;

  // Extract city/location data from API
  const locations = useMemo(() => {
    return data?.map((item, index) => {
      const city = item.city || item.City || item.location || item.Location || 
                  item.address || item.Address || item.country || item.Country;
      const lat = item.latitude || item.Latitude || item.lat || item.Lat;
      const lng = item.longitude || item.Longitude || item.lng || item.Lng || item.long;
      
      return {
        id: index,
        name: item.name || item.Name || item.employee_name || `Employee ${index + 1}`,
        city: city || `City ${index + 1}`,
        lat: lat ? parseFloat(lat) : getPosition(index)[0],
        lng: lng ? parseFloat(lng) : getPosition(index)[1]
      };
    }) || [];
  }, [data]);

  const handleBack = () => {
    navigate('/list');
  };

  if (loading) {
    return (
      <div className="map-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading map data...</p>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="map-container">
        <div className="no-data">No data available</div>
        <button onClick={handleBack} className="btn btn-primary">Back to List</button>
      </div>
    );
  }

  return (
    <div className="map-container">
      <header className="map-header">
        <button onClick={handleBack} className="btn btn-secondary">← Back</button>
        <h1>🗺️ Employee Locations Map</h1>
      </header>

      <div className="map-content">
        <div className="map-card">
          <h2>📍 Locations in Response Data</h2>
          <div className="map-wrapper">
            <MapContainer 
              center={defaultCenter} 
              zoom={defaultZoom} 
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {locations.slice(0, 20).map((loc) => (
                <Marker key={loc.id} position={[loc.lat, loc.lng]}>
                  <Popup>
                    <div className="popup-content">
                      <strong>👤 {loc.name}</strong>
                      <br />
                      <span>📍 {loc.city}</span>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>

        <div className="location-list">
          <h3>📋 Locations ({locations.length})</h3>
          <ul>
            {locations.slice(0, 15).map((loc) => (
              <li key={loc.id}>
                <span className="loc-icon">📍</span>
                <strong>{loc.name}</strong> - {loc.city}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MapView;