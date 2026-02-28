import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useData } from '../context/DataContext';
import ThemeToggle from '../components/ThemeToggle';
import './BarGraph.css';

const BarGraph = () => {
  const navigate = useNavigate();
  const { data, loading, selectedItem } = useData();

  const chartData = data.slice(0, 10).map((item, index) => {
    const salary = item.salary || 0;
    const name = item.name || `Employee ${index + 1}`;
    return {
      name: String(name).substring(0, 15),
      salary: parseFloat(salary) || 0
    };
  });

  const handleBack = () => {
    navigate('/list');
  };

  if (loading) {
    return (
      <div className="bargraph-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading chart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bargraph-container">
      <header className="bargraph-header">
        <button onClick={handleBack} className="btn btn-secondary">← Back</button>
        <h1>📊 Salary Bar Graph</h1>
        <ThemeToggle />
      </header>

      <div className="bargraph-content">
        <div className="chart-card">
          <h2>💰 First 10 Employees - Salary Distribution</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="name" 
                  angle={-45} 
                  textAnchor="end" 
                  interval={0}
                  height={80}
                  style={{ fontSize: '12px', fill: 'currentColor' }}
                />
                <YAxis style={{ fontSize: '12px', fill: 'currentColor' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #1a1a2e',
                    borderRadius: '5px',
                    color: '#1a1a2e'
                  }}
                />
                <Legend />
                <Bar dataKey="salary" fill="#1a1a2e" name="Salary ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BarGraph;