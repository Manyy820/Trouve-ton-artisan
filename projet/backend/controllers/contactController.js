const nodemailer = require('nodemailer');
const createTransporter = require('../config/mailer');
const { Artisan } = require('../models');

// Envoyer un message à un artisan
const sendContact = async (req, res) => {
    try {
        const { id_artisan, nom, email, sujet, message } = req.body;

        // Validation des champs
        if (
            !Number.isInteger(id_artisan) ||
            id_artisan <= 0 ||
            typeof nom !== 'string' ||
            typeof email !== 'string' ||
            typeof sujet !== 'string' ||
            typeof message !== 'string' ||
            !nom.trim() ||
            !email.trim() ||
            !sujet.trim() ||
            !message.trim()
        ) {
            return res.status(400).json({
                message: 'Tous les champs sont obligatoires et doivent être valides.'
            });
        }

        // Validation de l'adresse email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: 'Adresse email invalide.'
            });
        }

        // Limitation de la taille des champs
        if (
            nom.length > 100 ||
            email.length > 254 ||
            sujet.length > 150 ||
            message.length > 3000
        ) {
            return res.status(400).json({
                message: 'Un ou plusieurs champs sont trop longs.'
            });
        }

        // Vérifier que l'artisan existe
        const artisan = await Artisan.findByPk(id_artisan);

        if (!artisan) {
            return res.status(404).json({
                message: 'Artisan introuvable.'
            });
        }

        // Envoi du message en environnement de test
        const transporter = await createTransporter();

        const info = await transporter.sendMail({
            from: 'contact@trouve-ton-artisan.test',
            to: artisan.email,
            replyTo: email,
            subject: sujet,
            text: `Nom : ${nom}\nEmail : ${email}\n\n${message}`
        });

        console.log(
            'Aperçu du message :',
            nodemailer.getTestMessageUrl(info)
        );

        res.status(200).json({
            message: 'Message envoyé avec succès.'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erreur lors de l’envoi du message.'
        });
    }
};

module.exports = {
    sendContact
};