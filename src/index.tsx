import '@fontsource-variable/inter';
import React from 'react';
import { createRoot } from 'react-dom/client';
import Root from './components/Root';

const root = createRoot(document.getElementById('root')!);
root.render(<Root />);
