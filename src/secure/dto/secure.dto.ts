// -Path: "Nest TypeScript/src/secure/dto/secure.dto.ts"

export const envConfigs = [
    'VITE_MODE',
    'VITE_TOKEN_KEY',
    'VITE_URL',
    'VITE_HOST',
    'VITE_PORT',
    'VITE_BASE',
    'MONGODB_URI',
    'JWT_SECRET',
    'JWT_EXPIRES_IN',
    'JWT_REFRESH_SECRET',
    'JWT_REFRESH_EXPIRES_IN',
    'BCRYPT_ROUNDS',
    'PASSWORD_HASH_SALT',
    'GOOGLE_CLIENT_ID',
    'GOOGLE_CLIENT_SECRET',
    'GOOGLE_CALLBACK_URL',
] as const;

export type EnvConfig = {
    [key in (typeof envConfigs)[number]]?: string;
};
