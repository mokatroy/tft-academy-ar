import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { installImageFallback } from './lib/images';
import './index.css';
import './set18-builder.css';

installImageFallback();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
