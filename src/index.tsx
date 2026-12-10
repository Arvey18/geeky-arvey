import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './javascripts/app';
import * as serviceWorker from './serviceWorker';

createRoot(document.getElementById('root')!).render(<App />);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
serviceWorker.unregister();
