const Categorie = require('./categorie');
const Specialite = require('./specialite');
const Artisan = require('./artisan');

// Relation entre catégorie et spécialité
Categorie.hasMany(Specialite, {
    foreignKey: 'id_categorie'
});

Specialite.belongsTo(Categorie, {
    foreignKey: 'id_categorie'
});

// Relation entre spécialité et artisan
Specialite.hasMany(Artisan, {
    foreignKey: 'id_specialite'
});

Artisan.belongsTo(Specialite, {
    foreignKey: 'id_specialite'
});

module.exports = {
    Categorie,
    Specialite,
    Artisan
};