import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
    const app = express();
    const PORT = 3000;

    // API routes or logic FIRST (if any)

    // Vite middleware for development
    if (process.env.NODE_ENV !== 'production') {
        const { createServer: createViteServer } = await import('vite');
        const vite = await createViteServer({
            server: { middlewareMode: true },
            appType: 'custom',
        });
        app.use(vite.middlewares);
    } else {
        const distPath = path.join(process.cwd(), 'dist');
        app.use(express.static(distPath));
    }

    // Custom routing for Clean URLs
    app.get('/', (req, res) => {
        const target = process.env.NODE_ENV === 'production' 
            ? path.join(process.cwd(), 'dist', 'index.html')
            : path.join(__dirname, 'index.html');
        res.sendFile(target);
    });

    app.get('/review', (req, res) => {
        const target = process.env.NODE_ENV === 'production' 
            ? path.join(process.cwd(), 'dist', 'review.html')
            : path.join(__dirname, 'review.html');
        res.sendFile(target);
    });

    app.get('/privacy', (req, res) => {
        const target = process.env.NODE_ENV === 'production' 
            ? path.join(process.cwd(), 'dist', 'privacy.html')
            : path.join(__dirname, 'privacy.html');
        res.sendFile(target);
    });

    app.get('/terms', (req, res) => {
        const target = process.env.NODE_ENV === 'production' 
            ? path.join(process.cwd(), 'dist', 'terms.html')
            : path.join(__dirname, 'terms.html');
        res.sendFile(target);
    });

    // 404 Handler
    app.use((req, res) => {
        const target = process.env.NODE_ENV === 'production' 
            ? path.join(process.cwd(), 'dist', '404.html')
            : path.join(__dirname, '404.html');
        res.status(404).sendFile(target);
    });

    app.listen(PORT, '0.0.0.0', () => {
        console.log(`VitalMaca running at http://0.0.0.0:${PORT} [${process.env.NODE_ENV || 'development'}]`);
    });
}

startServer();
