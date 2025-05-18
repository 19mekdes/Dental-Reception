import React from 'react';


import ReceptionDashboard from './components/ReceptionDashboard';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <ReceptionDashboard />
    </ErrorBoundary>
  );
}

export default App;