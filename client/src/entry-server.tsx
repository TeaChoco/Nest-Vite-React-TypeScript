// -Path: 'client/src/entry-server.tsx'
import './index.css';
import App from './App';
import i18n from './i18n';
import { StaticRouter } from 'react-router-dom';
import { renderToString } from 'react-dom/server';
import { getRouteMeta } from './secure/routeMeta';

export function getHeadHtml(url: string): string {
    const meta = getRouteMeta(url);
    return [
        `<title>${meta.title}</title>`,
        `<meta name="description" content="${meta.description}" />`,
        `<meta property="og:title" content="${meta.title}" />`,
        `<meta property="og:description" content="${meta.description}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${meta.title}" />`,
        `<meta name="twitter:description" content="${meta.description}" />`,
    ].join('\n        ');
}

export function render(url: string, lang: string = 'en') {
    i18n.changeLanguage(lang);
    return renderToString(
        <StaticRouter location={url}>
            <App />
        </StaticRouter>,
    );
}
