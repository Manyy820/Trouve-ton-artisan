const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Specialite = sequelize.define('Specialite', {
    id_specialite: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nom_specialite: {
        type: DataTypes.STRING,
        allowNull: false
    },
    id_categorie: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'categorie',
            key: 'id_categorie'
        }
    }
}, {
    tableName: 'specialite',
    timestamps: false
});

module.exports = Specialite;