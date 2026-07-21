//-Path: 'Vite-React-TypeScript/src/secure/env.ts'
import { z } from 'zod';
import { createEnv } from '@t3-oss/env-core';

const rawEnv = createEnv({
    client: {
        VITE_MODE: z.enum(['development', 'production', 'test']).default('development'),
        VITE_BASE: z.string().default('/'),
        VITE_HOST: z.string().default('0.0.0.0'),
        VITE_PORT: z.coerce.number().int().positive().default(5001),
        VITE_URL: z.string().url().default('http://127.0.0.1:5001'),
        VITE_TOKEN_KEY: z.string().default(''),
    },
    clientPrefix: 'VITE_',
    runtimeEnv: import.meta.env,
    emptyStringAsUndefined: true,
});

const env = {
    MODE: rawEnv.VITE_MODE,
    BASE: rawEnv.VITE_BASE,
    HOST: rawEnv.VITE_HOST,
    PORT: rawEnv.VITE_PORT,
    URL: rawEnv.VITE_URL,
    TOKEN_KEY: rawEnv.VITE_TOKEN_KEY,
} as const;

export const isDev = env.MODE === 'development';

export default env;
