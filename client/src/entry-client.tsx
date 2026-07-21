// -Path: 'client/src/entry-client.tsx'
import App from './App';
import env from './secure/env';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import Providers from './components/provider/Providers';

hydrateRoot(
    document.getElementById('root')!,
    <Providers>
        <BrowserRouter basename={env.BASE}>
            <App />
        </BrowserRouter>
    </Providers>,
);
