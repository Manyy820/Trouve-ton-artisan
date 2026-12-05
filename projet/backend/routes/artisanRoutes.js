const express = require('express');
const router = express.Router();

const {
    getAllArtisans,
    getArtisansDuMois,
    getArtisansByCategorie,
    getArtisanById,
    searchArtisans
} = require('../controllers/artisanController');

// Récupérer tous les artisans
router.get('/', getAllArtisans);

// Récupérer les artisans du mois
router.get('/du-mois', getArtisansDuMois);

// Récupérer les artisans par catégorie
router.get('/categorie/:id', getArtisansByCategorie);

// Rechercher des artisans
router.get('/recherche', searchArtisans);

// Récupérer un artisan par son identifiant
router.get('/:id', getArtisanById);

module.exports = router;