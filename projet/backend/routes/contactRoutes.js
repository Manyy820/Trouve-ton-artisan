const express = require('express');
const router = express.Router();

const {
    sendContact
} = require('../controllers/contactController');

// Envoyer un message à un artisan
router.post('/', sendContact);

module.exports = router;