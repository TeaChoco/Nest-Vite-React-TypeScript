//-Path: 'Vite-Extra-React-SSR-TypeScript/src/secure/env.ts"

const BASE = String(import.meta.env.VITE_BASE || '/');
const MODE = String(import.meta.env.VITE_MODE || 'development');
const HOST = String(import.meta.env.VITE_HOST || '0.0.0.0');

const env = {
    BASE,
    MODE,
    HOST,
    PORT: Number(import.meta.env.VITE_PORT || 5001),
    TOKEN_KEY: String(import.meta.env.VITE_TOKEN_KEY || ''),
    URL: String(import.meta.env.VITE_URL || 'http://127.0.0.1:5001'),
} as const;

export const isDev = env.MODE === 'development';

export default env;
