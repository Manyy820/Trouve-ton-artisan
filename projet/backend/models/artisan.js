const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Artisan = sequelize.define('Artisan', {
    id_artisan: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nom_artisan: {
        type: DataTypes.STRING,
        allowNull: false
    },
    note: {
        type: DataTypes.DECIMAL(2, 1)
    },
    localisation: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT
    },
    email: {
        type: DataTypes.STRING
    },
    site_web: {
        type: DataTypes.STRING
    },
    image: {
        type: DataTypes.STRING
    },
    artisan_du_mois: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    id_specialite: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'specialite',
            key: 'id_specialite'
        }
    }
}, {
    tableName: 'artisan',
    timestamps: false
});

module.exports = Artisan;