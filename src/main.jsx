import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import CheckFetch from './CheckFetch.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <CheckFetch />
  </StrictMode>,
);
