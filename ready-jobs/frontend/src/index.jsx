import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import {QueryClientProvider, QueryClient} from "@tanstack/react-query"
import { BrowserRouter as Router } from 'react-router-dom';
import "./index.css";
import { AuthProvider } from './context/AuthContext';


const mapsKey = import.meta.env.REACT_APP_GOOGLE_MAPS_API_KEY;
if (mapsKey) {
  const mapsScript = document.createElement('script');
  mapsScript.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(mapsKey)}&libraries=places`;
  mapsScript.async = true;
  document.head.append(mapsScript);
}

const root = ReactDOM.createRoot(document.getElementById('root'));
const queryClient = new QueryClient();
root.render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <Router>
        <AuthProvider>
          <App />
        </AuthProvider>
      </Router>
    </QueryClientProvider>
  </React.StrictMode>
);

