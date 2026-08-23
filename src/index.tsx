import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from '@/app/App';
import { QueryProvider } from '@/app/providers/QueryProvider/';
import { ThemeProvider } from '@/app/providers/ThemeProvider/';

const rootElement = document.getElementById('root');

if (!rootElement) {
    throw new Error('Root element not found');
}

const root = createRoot(rootElement);

root.render(
    <React.StrictMode>
        <BrowserRouter>
            <QueryProvider>
                <ThemeProvider>
                    <App />
                </ThemeProvider>
            </QueryProvider>
        </BrowserRouter>
    </React.StrictMode>
);