const { Sequelize } = require('sequelize');
require('dotenv').config();

// Configuration de la connexion à MySQL
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        dialect: 'mysql',
        logging: false,
        dialectOptions: process.env.DB_SSL === 'true'
            ? {
                ssl: {
                    rejectUnauthorized: true
                }
            }
            : {
                allowPublicKeyRetrieval: true
            }
    }
);

module.exports = sequelize;