import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useData } from '../context/DataContext';
import './BarGraph.css';

const BarGraph = () => {
  const navigate = useNavigate();
  const { data, loading } = useData();

  // Get first 10 employees and extract salary data
  const chartData = data?.slice(0, 10).map((item, index) => {
    // Try to find a salary-like field
    const salary = item.salary || item.Salary || item.SALARY || item.wage || item.Wage || 
                  item.amount || parseFloat(item.amount) || (index + 1) * 10000;
    const name = item.name || item.Name || item.employee_name || item.EmployeeName || 
                item.first_name || item.FirstName || `Employee ${index + 1}`;
    return {
      name: String(name).substring(0, 15),
      salary: parseFloat(salary) || 0
    };
  }) || [];

  const handleBack = () => {
    navigate('/list');
  };

  if (loading) {
    return (
      <div className="bargraph-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading chart data...</p>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="bargraph-container">
        <div className="no-data">No data available</div>
        <button onClick={handleBack} className="btn btn-primary">Back to List</button>
      </div>
    );
  }

  return (
    <div className="bargraph-container">
      <header className="bargraph-header">
        <button onClick={handleBack} className="btn btn-secondary">← Back</button>
        <h1>📊 Salary Bar Graph</h1>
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
                  style={{ fontSize: '12px' }}
                />
                <YAxis />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #667eea',
                    borderRadius: '5px'
                  }}
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Salary']}
                />
                <Legend />
                <Bar dataKey="salary" fill="#667eea" name="Salary ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BarGraph;