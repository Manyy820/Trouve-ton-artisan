-- ==========================================
-- Projet : Trouve ton artisan !
-- Script : 03_requetes_tests.sql
-- Objectif : Vérification des données
-- ==========================================

USE trouve_ton_artisan;

-- ==========================================
-- Test 1 : Nombre d'enregistrements
-- ==========================================

SELECT COUNT(*) AS nombre_categories
FROM categorie;

-- Résultat attendu : 4

SELECT COUNT(*) AS nombre_specialites
FROM specialite;

-- Résultat attendu : 15

SELECT COUNT(*) AS nombre_artisans
FROM artisan;

-- Résultat attendu : 17

-- ==========================================
-- Test 2 : Liste des artisans avec leur
-- spécialité et leur catégorie
-- ==========================================

SELECT
    a.nom_artisan,
    a.note,
    a.localisation,
    s.nom_specialite,
    c.nom_categorie
FROM artisan AS a
INNER JOIN specialite AS s
    ON a.id_specialite = s.id_specialite
INNER JOIN categorie AS c
    ON s.id_categorie = c.id_categorie
ORDER BY a.nom_artisan ASC;

-- Résultat attendu : 17 artisans associés
-- à leur spécialité et à leur catégorie.

-- ==========================================
-- Test 3 : Afficher les artisans du mois
-- ==========================================

SELECT
    a.nom_artisan,
    a.note,
    s.nom_specialite,
    a.localisation
FROM artisan AS a
INNER JOIN specialite AS s
    ON a.id_specialite = s.id_specialite
WHERE a.artisan_du_mois = TRUE
ORDER BY a.note DESC;

-- Résultat attendu : 3 artisans du mois.

-- ==========================================
-- Test 4 : Filtrer les artisans par catégorie
-- ==========================================

SELECT
    a.nom_artisan,
    a.note,
    s.nom_specialite,
    a.localisation
FROM artisan AS a
INNER JOIN specialite AS s
    ON a.id_specialite = s.id_specialite
INNER JOIN categorie AS c
    ON s.id_categorie = c.id_categorie
WHERE c.nom_categorie = 'Alimentation'
ORDER BY a.nom_artisan ASC;

-- Résultat attendu : 4 artisans appartenant
-- à la catégorie Alimentation.

-- ==========================================
-- Test 5 : Rechercher un artisan par son nom
-- ==========================================

SELECT
    a.nom_artisan,
    a.note,
    s.nom_specialite,
    a.localisation
FROM artisan AS a
INNER JOIN specialite AS s
    ON a.id_specialite = s.id_specialite
WHERE a.nom_artisan LIKE '%pain%';

-- Résultat attendu : 1 artisan.
-- Au pain chaud.

-- ==========================================
-- Test 6 : Vérification de l'intégrité
-- des données
-- ==========================================

-- Vérifier l'absence de notes invalides

SELECT COUNT(*) AS notes_invalides
FROM artisan
WHERE note NOT BETWEEN 0 AND 5;

-- Résultat attendu : 0

-- Vérifier l'absence d'artisans sans spécialité

SELECT COUNT(*) AS artisans_sans_specialite
FROM artisan AS a
LEFT JOIN specialite AS s
    ON a.id_specialite = s.id_specialite
WHERE s.id_specialite IS NULL;

-- Résultat attendu : 0

-- Vérifier l'absence de spécialités sans catégorie

SELECT COUNT(*) AS specialites_sans_categorie
FROM specialite AS s
LEFT JOIN categorie AS c
    ON s.id_categorie = c.id_categorie
WHERE c.id_categorie IS NULL;

-- Résultat attendu : 0