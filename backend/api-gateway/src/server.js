require('dotenv').config();
const express = require('express');
const cors = require('cors'); // 1. CORS-ийг дуудна
const { createProxyMiddleware } = require('http-proxy-middleware');
const morgan = require('morgan');
const { verifyToken } = require('./middleware/auth.middleware');

const app = express();

// 2. 🔥 CORS ТОХИРГОО (ХАМГИЙН ДЭЭР НЬ БАЙХ ЁСТОЙ)
app.use(cors({
    origin: 'http://localhost:5173', // Чиний Frontend-ийн хаяг
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-user-id', 'x-user-role'],
    credentials: true
}));

app.use(morgan('dev'));

// 🔥 Universal proxy setup
const setupProxy = (target, basePath = '', isGraphql = false) => {
    return createProxyMiddleware({
        target,
        changeOrigin: true,
        pathRewrite: isGraphql
            ? { '^/graphql': '' }
            : basePath
            ? { [`^${basePath}`]: '' }
            : {},
        onProxyReq: (proxyReq, req) => {
            // Proxy дамжуулахдаа хэрэглэгчийн мэдээллийг Header-т нэмэх
            if (req.user) {
                proxyReq.setHeader('x-user-id', String(req.user.id));
                proxyReq.setHeader('x-user-role', String(req.user.role || ''));
            }
        }
    });
};

// ✅ AUTH (TOKEN ШАЛГАХГҮЙ - Нэвтрэх хэсэг)
app.use(
    '/api/auth',
    setupProxy(
        process.env.AUTH_SERVICE_URL || 'http://localhost:3001',
        '/api/auth'
    )
);

// 🔒 TOKEN middleware (Auth-аас бусад бүх хүсэлт дээр токен шалгана)
// Хэрэв чиний verifyToken функц дотор алдаа гарвал энд гацна шүү
app.use((req, res, next) => {
    // GraphQL Playground эсвэл зарим нээлттэй хүсэлтийг алгасах бол энд нөхцөл нэмж болно
    verifyToken(req, res, next);
});

// ✅ COURSES
app.use(
    '/api/courses',
    setupProxy(
        process.env.COURSE_SERVICE_URL || 'http://localhost:3003',
        '/api/courses'
    )
);

// ✅ GRAPHQL
app.use(
    '/graphql',
    setupProxy(
        process.env.STUDENT_SERVICE_URL || 'http://localhost:3002',
        '',
        true
    )
);

// ❌ 404 fallback
app.use((req, res) => {
    res.status(404).json({ message: 'Gateway: Path Not Found' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`🚀 Gateway running at http://localhost:${PORT}`);
});