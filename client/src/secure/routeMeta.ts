import env from "./env";

export interface RouteMeta {
    title: string;
    description: string;
    keywords: string[];
    author: string;
    image: string;
}

export type RouteMetaMap = { default: RouteMeta } & Record<string, Partial<RouteMeta>>;

export const routeMetaMap: RouteMetaMap = {
    default: {
        title: 'Nest Vite React TypeScript',
        description:
            'Full-stack monorepo starter with NestJS, Vite-powered React SSR, MongoDB, Socket.io, Passport auth, and i18n',
        keywords: [
            'TeaChoco',
            'Template',
            'TypeScript',
            'Nest.js',
            'Nestjs',
            'Nest',
            'Vite',
            'React.js',
            'Reactjs',
            'React',
            'SSR',
            'Tailwind CSS',
            'i18next',
            'Zustand',
            'Socket.io',
            'MongoDB',
            'Passport',
            'OAuth',
            'JWT',
            'Three.js',
        ],
        author: 'TeaChoco',
        image: '/nest-vite-react-ts.svg',
    },
    '/': {
        title: 'Nest Vite React TypeScript',
        description:
            'Full-stack monorepo starter with NestJS, Vite-powered React SSR, MongoDB, Socket.io, Passport auth, and i18n',
    },
    '/about': {
        title: 'About — Nest Vite React TypeScript',
        description: 'Explore the architecture and tech stack behind this full-stack monorepo starter',
    },
    '/auth': {
        title: 'Auth — Nest Vite React TypeScript',
        description: 'Login and register with email/password or Google OAuth',
    },
    '/threejs': {
        title: 'Three.js — Nest Vite React TypeScript',
        description: 'Interactive 3D scene using Three.js with React Three Fiber',
    },
    '/socket': {
        title: 'Socket.io — Nest Vite React TypeScript',
        description: 'Real-time Socket.io integration with live player count',
    },
};

/**
 * Find meta for a route, fallback to '/'
 */
export const getRouteMeta = (url: string): RouteMeta => {
    const pathname = new URL(url, env.URL).pathname;
    return { ...routeMetaMap.default, ...routeMetaMap[pathname] } as RouteMeta;
};
