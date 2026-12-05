-- ==========================================
-- Projet : Trouve ton artisan !
-- Script : 01_creation.sql
-- Objectif : Création de la base de données
-- ==========================================

CREATE DATABASE IF NOT EXISTS trouve_ton_artisan
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE trouve_ton_artisan;

-- ==========================================
-- Table : categorie
-- ==========================================

CREATE TABLE IF NOT EXISTS categorie (
    id_categorie INT UNSIGNED AUTO_INCREMENT,
    nom_categorie VARCHAR(100) NOT NULL,

    PRIMARY KEY (id_categorie),
    UNIQUE (nom_categorie)
) ENGINE=InnoDB;

-- ==========================================
-- Table : specialite
-- ==========================================

CREATE TABLE IF NOT EXISTS specialite (
    id_specialite INT UNSIGNED AUTO_INCREMENT,
    nom_specialite VARCHAR(100) NOT NULL,
    id_categorie INT UNSIGNED NOT NULL,

    PRIMARY KEY (id_specialite),
    UNIQUE (nom_specialite, id_categorie),

    CONSTRAINT fk_specialite_categorie
        FOREIGN KEY (id_categorie)
        REFERENCES categorie(id_categorie)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ==========================================
-- Table : artisan
-- ==========================================

CREATE TABLE IF NOT EXISTS artisan (
    id_artisan INT UNSIGNED AUTO_INCREMENT,
    nom_artisan VARCHAR(150) NOT NULL,
    note DECIMAL(2,1) NOT NULL,
    localisation VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    email VARCHAR(255) NOT NULL,
    site_web VARCHAR(255) DEFAULT NULL,
    image VARCHAR(255) DEFAULT NULL,
    artisan_du_mois BOOLEAN NOT NULL DEFAULT FALSE,
    id_specialite INT UNSIGNED NOT NULL,

    PRIMARY KEY (id_artisan),

    CONSTRAINT chk_artisan_note
        CHECK (note BETWEEN 0 AND 5),

    CONSTRAINT chk_artisan_du_mois
        CHECK (artisan_du_mois IN (0, 1)),

    CONSTRAINT fk_artisan_specialite
        FOREIGN KEY (id_specialite)
        REFERENCES specialite(id_specialite)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
) ENGINE=InnoDB;