-- ==========================================
-- Projet : Trouve ton artisan !
-- Script : 02_peuplement.sql
-- Objectif : Insertion des données de test
-- Source : data(2).xlsx
-- ==========================================

USE trouve_ton_artisan;

START TRANSACTION;

-- ==========================================
-- Insertion des catégories
-- ==========================================

INSERT INTO categorie (id_categorie, nom_categorie)
VALUES
    (1, 'Alimentation'),
    (2, 'Bâtiment'),
    (3, 'Fabrication'),
    (4, 'Services');

    -- ==========================================
-- Insertion des spécialités
-- ==========================================

INSERT INTO specialite
    (id_specialite, nom_specialite, id_categorie)
VALUES
    -- Alimentation
    (1, 'Boucher', 1),
    (2, 'Boulanger', 1),
    (3, 'Chocolatier', 1),
    (4, 'Traiteur', 1),

    -- Bâtiment
    (5, 'Chauffagiste', 2),
    (6, 'Electricien', 2),
    (7, 'Menuisier', 2),
    (8, 'Plombier', 2),

    -- Fabrication
    (9, 'Bijoutier', 3),
    (10, 'Couturier', 3),
    (11, 'Ferronier', 3),

    -- Services
    (12, 'Coiffeur', 4),
    (13, 'Fleuriste', 4),
    (14, 'Toiletteur', 4),
    (15, 'Webdesign', 4);

    -- ==========================================
-- Insertion des artisans
-- ==========================================

SET @description = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ';

INSERT INTO artisan (
    id_artisan,
    nom_artisan,
    note,
    localisation,
    description,
    email,
    site_web,
    image,
    artisan_du_mois,
    id_specialite
)
VALUES
    -- Alimentation
    (1, 'Boucherie Dumont', 4.5, 'Lyon',
    @description, 'boucherie.dumond@gmail.com',
    NULL, NULL, FALSE, 1),

    (2, 'Au pain chaud', 4.8, 'Montélimar',
    @description, 'aupainchaud@hotmail.com',
    NULL, NULL, TRUE, 2),

    (3, 'Chocolaterie Labbé', 4.9, 'Lyon',
    @description, 'chocolaterie-labbe@gmail.com',
    'https://chocolaterie-labbe.fr', NULL, TRUE, 3),

    (4, 'Traiteur Truchon', 4.1, 'Lyon',
    @description, 'contact@truchon-traiteur.fr',
    'https://truchon-traiteur.fr', NULL, FALSE, 4),

    -- Bâtiment
    (5, 'Orville Salmons', 5.0, 'Evian',
    @description, 'o-salmons@live.com',
    NULL, NULL, TRUE, 5),

    (6, 'Mont Blanc Eléctricité', 4.5, 'Chamonix',
    @description, 'contact@mont-blanc-electricite.com',
    'https://mont-blanc-electricite.com', NULL, FALSE, 6),

    (7, 'Boutot & fils', 4.7, 'Bourg-en-bresse',
    @description, 'boutot-menuiserie@gmail.com',
    'https://boutot-menuiserie.com', NULL, FALSE, 7),

    (8, 'Vallis Bellemare', 4.0, 'Vienne',
    @description, 'v.bellemare@gmail.com',
    'https://plomberie-bellemare.com', NULL, FALSE, 8),

    -- Fabrication
    (9, 'Claude Quinn', 4.2, 'Aix-les-bains',
    @description, 'claude.quinn@gmail.com',
    NULL, NULL, FALSE, 9),

    (10, 'Amitee Lécuyer', 4.5, 'Annecy',
    @description, 'a.amitee@hotmail.com',
    'https://lecuyer-couture.com', NULL, FALSE, 10),

    (11, 'Ernest Carignan', 5.0, 'Le Puy-en-Velay',
    @description, 'e-carigan@hotmail.com',
    NULL, NULL, FALSE, 11),

    -- Services
    (12, 'Royden Charbonneau', 3.8, 'Saint-Priest',
    @description, 'r.charbonneau@gmail.com',
    NULL, NULL, FALSE, 12),

    (13, 'Leala Dennis', 3.8, 'Chambéry',
    @description, 'l.dennos@hotmail.fr',
    'https://coiffure-leala-chambery.fr', NULL, FALSE, 12),

    (14, 'C''est sup''hair', 4.1, 'Romans-sur-Isère',
    @description, 'sup-hair@gmail.com',
    'https://sup-hair.fr', NULL, FALSE, 12),

    (15, 'Le monde des fleurs', 4.6, 'Annonay',
    @description, 'contact@le-monde-des-fleurs-annonay.fr',
    'https://le-monde-des-fleurs-annonay.fr', NULL, FALSE, 13),

    (16, 'Valérie Laderoute', 4.5, 'Valence',
    @description, 'v-laredoute@gmail.com',
    NULL, NULL, FALSE, 14),

    (17, 'CM Graphisme', 4.4, 'Valence',
    @description, 'contact@cm-graphisme.com',
    'https://cm-graphisme.com', NULL, FALSE, 15);

-- Validation de la transaction
COMMIT;