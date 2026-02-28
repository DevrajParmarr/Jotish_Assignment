import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import ThemeToggle from '../components/ThemeToggle';
import './List.css';

const List = () => {
  const { logout, user } = useAuth();
  const { data, loading, selectItem } = useData();
  const navigate = useNavigate();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [cityFilter, setCityFilter] = useState('');

  // Get unique departments and cities for filter dropdowns
  const departments = useMemo(() => {
    const depts = new Set(data.map(item => item.department).filter(Boolean));
    return Array.from(depts).sort();
  }, [data]);

  const cities = useMemo(() => {
    const cityList = new Set(data.map(item => item.city).filter(Boolean));
    return Array.from(cityList).sort();
  }, [data]);

  // Filter data based on search and filters
  const filteredData = useMemo(() => {
    return data.filter(item => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = !searchTerm || 
        item.name?.toLowerCase().includes(searchLower) ||
        item.position?.toLowerCase().includes(searchLower) ||
        item.city?.toLowerCase().includes(searchLower) ||
        item.department?.toLowerCase().includes(searchLower) ||
        item.state?.toLowerCase().includes(searchLower);
      
      const matchesDepartment = !departmentFilter || item.department === departmentFilter;
      const matchesCity = !cityFilter || item.city === cityFilter;
      
      return matchesSearch && matchesDepartment && matchesCity;
    });
  }, [data, searchTerm, departmentFilter, cityFilter]);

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

  const clearFilters = () => {
    setSearchTerm('');
    setDepartmentFilter('');
    setCityFilter('');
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
          <ThemeToggle />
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
        <h2>👥 Employee Data</h2>
        
        {/* Search and Filter Section */}
        <div className="search-filter-section">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by name, position, city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-group">
            <select 
              value={departmentFilter} 
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="filter-select"
            >
              <option value="">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            
            <select 
              value={cityFilter} 
              onChange={(e) => setCityFilter(e.target.value)}
              className="filter-select"
            >
              <option value="">All Cities</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
            
            {(searchTerm || departmentFilter || cityFilter) && (
              <button onClick={clearFilters} className="btn btn-clear">
                ✕ Clear
              </button>
            )}
          </div>
        </div>

        <p className="record-count">
          Showing {filteredData.length} of {data.length} employees
        </p>
        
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
              {filteredData.length > 0 ? (
                filteredData.map((item, index) => (
                  <tr key={index} onClick={() => handleItemClick(item)} className="clickable-row">
                    {Object.values(item).map((value, idx) => (
                      <td key={idx}>{value}</td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={Object.keys(data[0] || {}).length} className="no-results">
                    No employees found matching your criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default List;