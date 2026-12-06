require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const sequelize = require('./config/database');
const categorieRoutes = require('./routes/categorieRoutes');
const artisanRoutes = require('./routes/artisanRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
// Configuration du proxy en production sur Render
if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}
const PORT = process.env.PORT || 3000;

// Limitation des requêtes générales
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: 'Trop de requêtes. Veuillez réessayer plus tard.'
    }
});

// Protection du formulaire contre le spam
const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: 'Trop de messages envoyés. Veuillez réessayer plus tard.'
    }
});

// Middlewares
app.use(helmet());
app.use(cors({
    origin: process.env.FRONTEND_URL.split(',').map(url => url.trim()),
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json({ limit: '10kb' }));
app.use('/api', apiLimiter);
app.use('/api/categories', categorieRoutes);
app.use('/api/artisans', artisanRoutes);
app.use('/api/contact', contactLimiter, contactRoutes);

// Route de test
app.get('/', (req, res) => {
    res.json({
        message: 'API Trouve ton artisan opérationnelle'
    });
});

// Gestion des routes inexistantes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route introuvable.'
    });
});

// Gestion centralisée des erreurs
app.use((err, req, res, next) => {
    console.error(err.message);

    if (err.type === 'entity.too.large') {
        return res.status(413).json({
            message: 'Requête trop volumineuse.'
        });
    }

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            message: 'Format JSON invalide.'
        });
    }

    res.status(500).json({
        message: 'Une erreur interne est survenue.'
    });
});

// Connexion à la base et démarrage du serveur
async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Connexion à MySQL réussie.');

        app.listen(PORT, () => {
            console.log(`Serveur démarré sur http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Erreur de connexion :', error.message);
    }
}

startServer();