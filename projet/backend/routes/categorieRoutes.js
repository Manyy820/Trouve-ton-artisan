const express = require('express');
const router = express.Router();

const {
    getAllCategories
} = require('../controllers/categorieController');

// Récupérer toutes les catégories
router.get('/', getAllCategories);

module.exports = router;