import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Fonts
import '@fontsource/cabin/400.css';
import '@fontsource/cabin/400-italic.css';
import '@fontsource/cabin/500.css';
import '@fontsource/cabin/600.css';
import '@fontsource/cabin/600-italic.css';
import '@fontsource/cabin/700.css';

import '@fontsource/merriweather/300.css';
import '@fontsource/merriweather/300-italic.css';
import '@fontsource/merriweather/400.css';
import '@fontsource/merriweather/400-italic.css';
import '@fontsource/merriweather/700.css';
import '@fontsource/merriweather/700-italic.css';
import '@fontsource/merriweather/900.css';

import '@fontsource/geist-mono/400.css';
import '@fontsource/geist-mono/600.css';

import './index.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
