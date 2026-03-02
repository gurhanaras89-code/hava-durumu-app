import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { WeatherProvider } from "./context/WeatherContext"; // Bunu ekledik

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <WeatherProvider> {/* Uygulamayı sarmaladık */}
      <App />
    </WeatherProvider>
  </React.StrictMode>
);