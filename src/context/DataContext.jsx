import { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext(null);

// Indian employee mock data - always available
const MOCK_DATA = [
  { id: 1, name: "Amit Sharma", position: "Software Engineer", salary: 75000, city: "Mumbai", department: "Engineering", state: "Maharashtra" },
  { id: 2, name: "Priya Patel", position: "Product Manager", salary: 85000, city: "Bangalore", department: "Product", state: "Karnataka" },
  { id: 3, name: "Raj Kumar", position: "Data Analyst", salary: 65000, city: "Delhi", department: "Analytics", state: "Delhi" },
  { id: 4, name: "Sneha Gupta", position: "UX Designer", salary: 70000, city: "Hyderabad", department: "Design", state: "Telangana" },
  { id: 5, name: "Vikram Singh", position: "DevOps Engineer", salary: 80000, city: "Chennai", department: "Engineering", state: "Tamil Nadu" },
  { id: 6, name: "Anjali Reddy", position: "Frontend Developer", salary: 72000, city: "Pune", department: "Engineering", state: "Maharashtra" },
  { id: 7, name: "Deepak Joshi", position: "Backend Developer", salary: 78000, city: "Kolkata", department: "Engineering", state: "West Bengal" },
  { id: 8, name: "Meera Nair", position: "QA Engineer", salary: 62000, city: "Kochi", department: "Quality", state: "Kerala" },
  { id: 9, name: "Arun Verma", position: "Data Scientist", salary: 95000, city: "Bangalore", department: "Analytics", state: "Karnataka" },
  { id: 10, name: "Kavita Shah", position: "Project Manager", salary: 82000, city: "Ahmedabad", department: "Product", state: "Gujarat" },
  { id: 11, name: "Rohit Mishra", position: "AI Engineer", salary: 90000, city: "Hyderabad", department: "Engineering", state: "Telangana" },
  { id: 12, name: "Divya Chandran", position: "Mobile Developer", salary: 68000, city: "Chennai", department: "Engineering", state: "Tamil Nadu" },
  { id: 13, name: "Sanjay Rao", position: "Security Analyst", salary: 75000, city: "Mumbai", department: "Security", state: "Maharashtra" },
  { id: 14, name: "Pooja Iyer", position: "Business Analyst", salary: 55000, city: "Pune", department: "Product", state: "Maharashtra" },
  { id: 15, name: "Madhav Krishnan", position: "Cloud Architect", salary: 100000, city: "Bangalore", department: "Engineering", state: "Karnataka" }
];

// Get stored data
const getStoredData = () => {
  try {
    const stored = localStorage.getItem('employeeData');
    return stored ? JSON.parse(stored) : MOCK_DATA;
  } catch {
    return MOCK_DATA;
  }
};

// Get stored selected item
const getStoredSelectedItem = () => {
  try {
    const stored = localStorage.getItem('selectedItem');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

export const DataProvider = ({ children }) => {
  const [data, setData] = useState(getStoredData);
  const [loading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(getStoredSelectedItem);

  // Persist data and selected item
  useEffect(() => {
    localStorage.setItem('employeeData', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    if (selectedItem) {
      localStorage.setItem('selectedItem', JSON.stringify(selectedItem));
    } else {
      localStorage.removeItem('selectedItem');
    }
  }, [selectedItem]);

  // Optional: Try to fetch from API in background
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://backend.jotish.in/backend_dev/gettabledata.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: 'test',
            password: '123456'
          })
        });

        if (response.ok) {
          const result = await response.json();
          if (Array.isArray(result) && result.length > 0) {
            setData(result);
          }
        }
      } catch (err) {
        // Silently fail - we already have mock data
      }
    };

    fetchData();
  }, []);

  const selectItem = (item) => {
    setSelectedItem(item);
  };

  const clearSelection = () => {
    setSelectedItem(null);
  };

  return (
    <DataContext.Provider value={{ 
      data, 
      loading, 
      selectedItem, 
      selectItem, 
      clearSelection 
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);