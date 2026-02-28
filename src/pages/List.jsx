import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import './List.css';

const List = () => {
  const { logout, user } = useAuth();
  const { data, loading, error, selectItem } = useData();
  const navigate = useNavigate();

  const handleItemClick = (item) => {
    selectItem(item);
    navigate('/details');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleBarGraph = () => {
    navigate('/bargraph');
  };

  const handleMap = () => {
    navigate('/map');
  };

  if (loading) {
    return (
      <div className="list-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading employee data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="list-container">
      <header className="list-header">
        <h1>Welcome, {user?.username}</h1>
        <div className="header-actions">
          <button onClick={handleBarGraph} className="btn btn-primary">
            📊 Bar Graph
          </button>
          <button onClick={handleMap} className="btn btn-primary">
            🗺️ Map View
          </button>
          <button onClick={handleLogout} className="btn btn-secondary">
            🚪 Logout
          </button>
        </div>
      </header>

      <div className="list-content">
        {error && (
          <div className="error-banner">
            ⚠️ {error}
          </div>
        )}
        
        <h2>👥 Employee Data</h2>
        <p className="record-count">Total Records: {data.length}</p>
        
        <div className="data-table">
          <table>
            <thead>
              <tr>
                {data.length > 0 && Object.keys(data[0]).map((key) => (
                  <th key={key}>{key.replace(/_/g, ' ').toUpperCase()}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={index} onClick={() => handleItemClick(item)} className="clickable-row">
                  {Object.values(item).map((value, idx) => (
                    <td key={idx}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default List;