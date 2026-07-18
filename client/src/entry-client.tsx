// -Path: 'client/src/entry-client.tsx'
import App from './App';
import env from './secure/env';
import Providers from './providers/Providers';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

const basename = env.BASE;

hydrateRoot(
    document.getElementById('root')!,
    <Providers>
        <BrowserRouter basename={basename}>
            <App />
        </BrowserRouter>
    </Providers>,
);
