const { Artisan, Specialite, Categorie } = require('../models');
const { Op } = require('sequelize');

// Récupérer tous les artisans
const getAllArtisans = async (req, res) => {
    try {
        const artisans = await Artisan.findAll({
            include: [{
                model: Specialite,
                include: [{
                    model: Categorie
                }]
            }]
        });

        res.status(200).json(artisans);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erreur lors de la récupération des artisans.'
        });
    }
};

// Récupérer les artisans du mois
const getArtisansDuMois = async (req, res) => {
    try {
        const artisans = await Artisan.findAll({
            where: {
                artisan_du_mois: true
            },
            include: [{
                model: Specialite,
                include: [{
                    model: Categorie
                }]
            }]
        });

        res.status(200).json(artisans);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erreur lors de la récupération des artisans du mois.'
        });
    }
};

// Récupérer les artisans par catégorie
const getArtisansByCategorie = async (req, res) => {
    try {
        const idCategorie = Number(req.params.id);

        if (!Number.isInteger(idCategorie) || idCategorie <= 0) {
            return res.status(400).json({
                message: 'Identifiant de catégorie invalide.'
            });
        }

        const artisans = await Artisan.findAll({
            include: [{
                model: Specialite,
                where: {
                    id_categorie: idCategorie
                },
                include: [{
                    model: Categorie
                }]
            }]
        });

        res.status(200).json(artisans);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erreur lors du filtrage des artisans.'
        });
    }
};

// Récupérer un artisan par son identifiant
const getArtisanById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Identifiant artisan invalide.'
            });
        }

        const artisan = await Artisan.findByPk(id, {
            include: [{
                model: Specialite,
                include: [{
                    model: Categorie
                }]
            }]
        });

        if (!artisan) {
            return res.status(404).json({
                message: 'Artisan introuvable.'
            });
        }

        res.status(200).json(artisan);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erreur lors de la récupération de l’artisan.'
        });
    }
};

// Rechercher des artisans
const searchArtisans = async (req, res) => {
    try {
        const recherche = req.query.q;

        if (
            typeof recherche !== 'string' ||
            recherche.trim().length === 0 ||
            recherche.length > 100
        ) {
            return res.status(400).json({
                message: 'Recherche invalide.'
            });
        }

        const terme = `%${recherche.trim()}%`;

        const artisans = await Artisan.findAll({
            where: {
                [Op.or]: [
                    {
                        nom_artisan: {
                            [Op.like]: terme
                        }
                    },
                    {
                        localisation: {
                            [Op.like]: terme
                        }
                    },
                    {
                        '$Specialite.nom_specialite$': {
                            [Op.like]: terme
                        }
                    }
                ]
            },
            include: [{
                model: Specialite,
                include: [{
                    model: Categorie
                }]
            }]
        });

        res.status(200).json(artisans);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erreur lors de la recherche.'
        });
    }
};

module.exports = {
    getAllArtisans,
    getArtisansDuMois,
    getArtisansByCategorie,
    getArtisanById,
    searchArtisans
};