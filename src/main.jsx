import { Fragment } from 'react';
import { createRoot } from 'react-dom/client';

// Css
import './index.css';

// Application
import App from './App';

// React-toastify
import { ToastContainer } from 'react-toastify';

createRoot(document.getElementById('root')).render(
    <Fragment>
        <App />
        <ToastContainer />
    </Fragment>
)