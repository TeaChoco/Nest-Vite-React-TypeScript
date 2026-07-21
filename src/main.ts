// -Path: 'Nest-TypeScript/src/main.ts'
import os from 'node:os';
import chalk from 'chalk';
import { createServer } from 'vite';
import { AppModule } from './app.module';
import packageJson from '../package.json';
import { NestFactory } from '@nestjs/core';
import tailwindcss from '@tailwindcss/vite';
import cookieParserSDK from 'cookie-parser';
import { SecureService } from './secure/secure.service';
import { Logger, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { SwaggerTheme, SwaggerThemeNameEnum } from 'swagger-themes';
import { json, NextFunction, Request, Response, urlencoded } from 'express';

async function bootstrap() {
    const time = Date.now();
    const app = await NestFactory.create(AppModule);
    const httpServer = app.getHttpServer();
    const secureService = app.get(SecureService);
    const { VITE_BASE, VITE_HOST, VITE_PORT, VITE_URL } = secureService.getEnvConfig();
    const port = Number(VITE_PORT) ?? 5001;
    const host = VITE_HOST ?? '0.0.0.0';
    const base = VITE_BASE ?? '/';

    // --- Global Middlewares ---
    app.useGlobalPipes(new ValidationPipe({ transform: true }));
    app.use(urlencoded({ extended: true, limit: '50mb' }));
    app.use(json({ limit: '50mb' }));
    app.use(cookieParserSDK());
    app.enableCors({
        origin: secureService.getAllowedUrls(),
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
        credentials: true,
        allowedHeaders: ['Content-Type', 'Authorization'],
    });

    // --- Swagger Documentation (only Dev) ---
    if (secureService.isDev()) {
        const theme = new SwaggerTheme();
        const themeKeys = Object.keys(SwaggerThemeNameEnum);
        const config = new DocumentBuilder()
            .setTitle('Nest TypeScript Server Rest API')
            .setDescription(
                'Nest TypeScript Rest API for Projects. have many UI theme support. have /api-classic, /api-dark-monokai, /api-dark, /api-dracula, /api-feeling-blue, /api-flattop, /api-gruvbox, /api-material, /api-monokai, /api-muted, /api-newspaper, /api-nord-dark, /api-one-dark, /api-outline',
            )
            .setVersion(packageJson.version)
            .build();

        const document = SwaggerModule.createDocument(app, config);
        SwaggerModule.setup('api', app, document, {
            explorer: true,
            swaggerOptions: {
                authAction: {
                    defaultBearerAuth: {
                        name: 'defaultBearerAuth',
                        schema: {
                            type: 'http',
                            scheme: 'basic',
                        },
                        value: 'Basic <base64_encoded_credentials>',
                    },
                },
            },
        });
        themeKeys.forEach((key) => {
            SwaggerModule.setup(`api-${key.toLocaleLowerCase()}`, app, document, {
                explorer: true,
                customCss: theme.getBuffer(SwaggerThemeNameEnum[key]),
            });
        });
    }

    // --- Vite SSR Middleware for Development ---
    const { readFileSync } = await import('node:fs');
    const { resolve: resolvePath } = await import('node:path');
    const clientRoot = resolvePath(process.cwd(), 'client');

    const vite = await createServer({
        base,
        root: clientRoot,
        appType: 'custom',
        plugins: [tailwindcss()],
        resolve: {
            alias: {
                '~': resolvePath(clientRoot, 'src'),
            },
        },
        server: {
            host,
            port,
            middlewareMode: true,
            hmr: { server: httpServer, host, port },
        },
    });
    app.use(vite.middlewares);

    // --- SSR: render server-side HTML for non-API routes ---
    app.use(async (req: Request, res: Response, next: NextFunction) => {
        const excludePaths = ['/api', '/socket.io', '/.well-known'];
        if (excludePaths.some((path) => req.originalUrl.startsWith(path))) return next();
        try {
            const url = req.originalUrl;
            const template = readFileSync(resolvePath(clientRoot, 'index.html'), 'utf-8');
            const html = await vite.transformIndexHtml(url, template);

            const cookies = req.headers.cookie || '';
            const langMatch = cookies.match(/i18next=([^;]+)/);
            const lang = langMatch ? langMatch[1] : 'en';

            const { render, getHeadHtml } = await vite.ssrLoadModule('/src/entry-server.tsx');
            const appHtml = render(url, lang);
            const headHtml = getHeadHtml(url);

            const ssrHtml = html
                .replace('<!--ssr-outlet-->', appHtml)
                .replace('<!--app-head-->', headHtml);

            res.status(200).set({ 'Content-Type': 'text/html' }).end(ssrHtml);
        } catch (err) {
            vite.ssrFixStacktrace(err as Error);
            try {
                const url = req.originalUrl;
                const template = readFileSync(resolvePath(clientRoot, 'index.html'), 'utf-8');
                const html = await vite.transformIndexHtml(url, template);

                res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
            } catch {
                next(err);
            }
        }
    });

    await app.listen(port, host);
    const addresses: string[] = [];
    const interfaces = os.networkInterfaces();
    Object.values(interfaces).forEach((ifaces) =>
        ifaces?.forEach((iface) => {
            if (iface.family === 'IPv4' && !iface.internal) addresses.push(iface.address);
        }),
    );

    console.log('\n');
    Logger.debug(
        `[${chalk.hex('#E0234E')('Nest')} ${chalk.hex('#646CFF')('Vite')} ${chalk.hex('#61DAFB')('React')} ${chalk.hex('#3178C6')('TypeScript')}] by ${chalk.bold(chalk.blue('TeaChoco'))} ${chalk.gray(`ready in ${Date.now() - time} ms`)}\n`,
    );
    Logger.debug(`🚀 Local: ${chalk.cyan(await app.getUrl())}`);
    addresses.forEach((addr) =>
        Logger.debug(`🌐 Network: ${chalk.cyan(`http://${addr}:${port}`)}`),
    );
    Logger.debug(`📄 API Docs: ${chalk.cyan(`${await app.getUrl()}/api`)}`);
    Logger.debug(
        `🔴 Allowed Origins: ${secureService
            .getAllowedUrls()
            .map((url) => chalk.cyan(url))
            .join(', ')}`,
    );
    console.log('\n');
}
bootstrap();
