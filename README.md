# Trouve ton artisan !

## 1. Présentation du projet

« Trouve ton artisan ! » est une application web permettant aux habitants de la région Auvergne-Rhône-Alpes de rechercher des artisans locaux, de consulter leurs prestations et de les contacter directement.

Ce projet a été réalisé dans le cadre de ma formation en développement web au Centre Européen de Formation (CEF).

## 2. Fonctionnalités

- Affichage des trois artisans du mois.
- Navigation dynamique par catégorie.
- Recherche d'artisans par nom, spécialité ou localisation.
- Consultation des fiches détaillées des artisans.
- Affichage dynamique des notes sous forme d'étoiles.
- Formulaire de contact avec envoi d'email en environnement de test.
- Navigation responsive adaptée aux mobiles, tablettes et ordinateurs.
- Page d'erreur 404 personnalisée.
- Pages d'informations légales en construction.
- Optimisation de l'accessibilité et du référencement naturel.

## 3. Technologies utilisées

### Conception

- Figma : réalisation des maquettes.
- Draw.io : réalisation du MCD et du MLD.

### Frontend

- HTML5
- CSS3
- Sass
- JavaScript
- React
- Vite
- Bootstrap
- React Router
- Axios

### Backend

- Node.js
- Express
- Sequelize
- MySQL
- Nodemailer
- Ethereal Email
- Helmet
- CORS
- Express Rate Limit
- Dotenv

### Outils de développement

- Visual Studio Code
- MySQL Workbench
- Git
- GitHub
- Lighthouse
- W3C Validator
- ESLint

## 4. Architecture du projet

- `database/` : scripts SQL et modèles de données.
- `frontend/` : interface utilisateur React.
- `projet/backend/` : API REST et logique serveur.
- `README.md` : documentation générale.
- `.gitignore` : exclusion des fichiers sensibles et inutiles.

Les captures d'écran, les ressources pédagogiques et les documents de travail sont conservés localement.

## 5. Installation du projet

### Prérequis

- Node.js et npm
- MySQL Server
- MySQL Workbench
- Git

### Configuration de la base de données

Exécuter les scripts SQL suivants dans MySQL Workbench, dans cet ordre :

1. `database/01_creation.sql`
2. `database/02_peuplement.sql`
3. `database/03_requetes_tests.sql`

La base de données `trouve_ton_artisan` contient :

- 4 catégories.
- 15 spécialités.
- 17 artisans.
- 3 artisans du mois.

### Installation du backend

Depuis la racine du projet :

```bash
cd projet/backend
npm ci
```

Créer un fichier `.env` à partir du fichier `.env.example`, puis renseigner les paramètres de connexion à MySQL.

Démarrer le serveur :

```bash
node server.js
```

L'API est accessible à l'adresse :

http://localhost:3000/api

### Installation du frontend

Depuis la racine du projet, dans un second terminal :

```bash
cd frontend
npm ci
```

Créer un fichier `.env` à partir du fichier `.env.example` avec la variable suivante :

```env
VITE_API_URL=http://localhost:3000/api
```

Démarrer le frontend :

```bash
npm run dev
```

L'application est accessible à l'adresse :

http://localhost:5173

### Compilation de production

Depuis le dossier frontend :

```bash
npm run build
```

Pour prévisualiser la version de production :

```bash
npm run preview
```

## 6. Documentation de l'API REST

| Méthode | Route | Description |
|---|---|---|
| GET | /api/categories | Liste des catégories |
| GET | /api/artisans | Liste des artisans |
| GET | /api/artisans/du-mois | Artisans du mois |
| GET | /api/artisans/categorie/:id | Artisans d'une catégorie |
| GET | /api/artisans/recherche?q=terme | Recherche d'artisans |
| GET | /api/artisans/:id | Fiche détaillée d'un artisan |
| POST | /api/contact | Envoi d'un formulaire de contact |

## 7. Sécurité

Plusieurs mesures de sécurité ont été mises en place :

- Protection des variables d'environnement avec les fichiers `.gitignore`.
- Configuration des en-têtes HTTP avec Helmet.
- Restriction des origines autorisées avec CORS.
- Utilisation de Sequelize pour les interactions avec la base de données.
- Validation des données côté frontend et backend.
- Limitation de la taille des recherches et des champs du formulaire.
- Limitation des requêtes JSON à 10 Ko.
- Limitation générale à 100 requêtes par période de 15 minutes et par adresse IP.
- Limitation des demandes de contact à 5 requêtes par période de 15 minutes et par adresse IP.
- Validation des protocoles HTTP et HTTPS pour les liens externes.
- Protection des liens ouverts dans un nouvel onglet.
- Gestion des erreurs sans divulgation d'informations techniques sensibles.
- Audit des dépendances avec npm audit.
- Suppression des dépendances inutilisées.

### Résultats des audits locaux

| Audit | Résultat |
|---|---|
| Frontend | 0 vulnérabilité détectée |
| Backend avant correction | 4 vulnérabilités modérées |
| Backend après correction | 2 vulnérabilités modérées |
| Vulnérabilités élevées | 0 |
| Vulnérabilités critiques | 0 |

Les vulnérabilités résiduelles concernent Sequelize et sa dépendance uuid. Aucune correction automatique compatible n'a été proposée lors de l'audit. Une mise à jour forcée a été écartée afin d'éviter une régression majeure.

Une veille sur les futures mises à jour de sécurité reste nécessaire.

## 8. Accessibilité et référencement

L'application a été développée selon une approche Mobile First, en tenant compte des recommandations WCAG 2.1.

Les mesures suivantes ont été intégrées :

- Navigation au clavier.
- Indicateurs de focus visibles.
- Lien d'évitement vers le contenu principal.
- Structure sémantique des pages.
- Hiérarchie des titres.
- Textes alternatifs des images.
- Libellés accessibles des formulaires.
- Vérification des contrastes de couleurs.
- Titres et descriptions adaptés aux différentes pages.
- Favicon personnalisé.
- Déclaration de la langue française.

## 9. Tests et validation

| Test | Résultat |
|---|---|
| Lighthouse - Accessibilité mobile | 100/100 sur les six types de pages testés |
| W3C - Validation HTML | 0 erreur et 0 avertissement sur les pages testées |
| ESLint | 0 erreur et 0 avertissement |
| Compilation de production | Réussie |
| Navigation et recherche | Validées |
| Formulaire de contact | Validé avec Ethereal |
| Test local d'injection SQL | Réussi |
| Protection anti-spam | Validée |
| Configuration CORS | Validée |
| En-têtes HTTP de sécurité | Validés |

Ces résultats correspondent aux tests effectués en environnement local. Ils ne constituent pas une certification complète de conformité WCAG ou de sécurité.

## 10. Limites et améliorations possibles

- Les emails sont envoyés dans un environnement de test Ethereal et ne sont pas distribués aux destinataires réels.
- Les pages légales sont actuellement en construction.
- Un pictogramme générique est utilisé pour illustrer les fiches artisans.
- La police Graphik est utilisée lorsqu'elle est disponible localement. Arial constitue la police de secours. Les fichiers Graphik Trial ne sont pas distribués dans le dépôt.
- Le référencement repose sur des métadonnées mises à jour côté client.
- Les dépendances doivent faire l'objet d'une veille de sécurité régulière.
- Les données pédagogiques et les ressources graphiques doivent être vérifiées avant toute diffusion publique définitive.

## Liens du projet

- Maquettes Figma : https://www.figma.com/design/poLey6ifbn5AsvsOHvntVO/Trouve-ton-artisan---Maquette
- Dépôt GitHub : https://github.com/Manyy820/Trouve-ton-artisan
- Site web : https://trouve-ton-artisan-web.onrender.com
- API REST : https://trouve-ton-artisan-3jmh.onrender.com

## Hébergement

L'application est déployée en ligne avec les services suivants :

- Frontend React/Vite : Render Static Site.
- Backend Node.js/Express : Render Web Service.
- Base de données : TiDB Cloud, compatible MySQL.
- Communication frontend/backend sécurisée par HTTPS.
- Connexion à la base de données sécurisée par TLS.
- Accès réseau à la base de données restreint aux adresses IP autorisées.

L'offre gratuite de Render peut entraîner un délai de
réponse lors du premier accès après une période d'inactivité.

## Limitation de l'envoi des emails en production

Le formulaire de contact a été développé avec Nodemailer
et testé avec succès en environnement local grâce à Ethereal.

En production, la connexion SMTP échoue sur l'offre gratuite
de Render avec une erreur ETIMEDOUT (CONNECT_TIMEOUT).

Le formulaire affiche correctement un message d'erreur
à l'utilisateur lorsque l'envoi échoue.

Les captures des tests locaux et des journaux du serveur
permettent de documenter cette limitation.

Une évolution possible serait d'utiliser un service
de messagerie reposant sur une API HTTPS.

L'envoi des emails reste donc non opérationnel en production.

## 12. Crédits

- Centre Européen de Formation : contexte pédagogique et ressources du projet.
- Région Auvergne-Rhône-Alpes : identité visuelle utilisée dans le cadre du devoir.
- Lucide : pictogramme artisan, sous licence ISC.

## 13. Auteur

Hugo Delpeyrou

Projet réalisé dans le cadre de la formation en développement web du Centre Européen de Formation.

Décembre 2026.