# ReactJS Employee Management Application

A full-featured ReactJS application for employee data management with authentication, data visualization, and camera functionality.

## 🚀 Live Demo

This app is deployed on Netlify. Connect this repository to Netlify for automatic deployment.

## Features

- **Login Authentication** - Secure login with username/password
- **Employee Data Table** - View all employee records with Indian data
- **Employee Details** - Detailed view of each employee
- **Camera Capture** - Take photos using device camera
- **Bar Graph** - Salary visualization with Recharts
- **Map View** - Employee locations on interactive map
- **Data Persistence** - All data persists across sessions

## Login Credentials

- Username: `testuser`
- Password: `Test123`

## Indian Employee Data (15 Records)

The app includes 15 Indian employees from:
- Mumbai, Bangalore, Delhi, Hyderabad, Chennai
- Pune, Kolkata, Kochi, Ahmedabad

## Tech Stack

- ReactJS with Vite
- React Router for navigation
- Recharts for data visualization
- React Leaflet for maps
- LocalStorage for data persistence

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

## Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## Deployment to Netlify

1. Push this code to a GitHub repository
2. Go to Netlify.com and sign in
3. Click "Add new site" → "Import an existing project"
4. Select your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy"

## Deployment to GitHub Pages

```bash
# Install gh-pages
npm install gh-pages --save-dev

# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

## Project Structure

```
react-app/
├── src/
│   ├── context/
│   │   ├── AuthContext.jsx    # Authentication
│   │   ├── DataContext.jsx    # Employee data
│   │   └── PhotoContext.jsx   # Camera photos
│   ├── pages/
│   │   ├── Login.jsx          # Login page
│   │   ├── List.jsx           # Employee list
│   │   ├── Details.jsx        # Employee details + camera
│   │   ├── PhotoResult.jsx    # Photo display
│   │   ├── BarGraph.jsx       # Salary chart
│   │   └── MapView.jsx        # Location map
│   ├── App.jsx                # Main app with routes
│   └── main.jsx               # Entry point
├── public/
│   └── _redirects             # Netlify redirects
├── package.json
└── vite.config.js
```

## Screenshots

The app features:
- Dark theme with gradient backgrounds
- Responsive design for mobile/tablet/desktop
- Interactive data visualizations

## License

MIT
