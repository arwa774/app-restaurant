# Gestion de Commandes Restaurant

Application web complète développée en MEAN Stack dans le cadre du module FullStack JS.
Polytech Sousse — Année universitaire 2025-2026

---

## Présentation

Cette application permet à un restaurant de gérer son catalogue de plats, ses catégories et ses commandes. Elle offre une interface moderne et intuitive pour effectuer toutes les opérations CRUD (Créer, Lire, Modifier, Supprimer) sur les données du restaurant, avec un calcul automatique du total des commandes.

---

## Technologies utilisées

### Backend
| Package | Version | Rôle |
|---|---|---|
| Node.js | v18+ | Environnement d'exécution serveur |
| Express | ^4.x | Framework pour les routes API REST |
| Mongoose | ^7.x | ODM pour la connexion à MongoDB |
| dotenv | ^16.x | Gestion des variables d'environnement |
| cors | ^2.x | Autorisation des requêtes cross-origin |
| nodemon | ^3.x | Redémarrage automatique du serveur |

### Frontend
| Package | Version | Rôle |
|---|---|---|
| Angular | 17 | Framework frontend (standalone components) |
| Bootstrap | ^5.x | Framework CSS responsive |
| SweetAlert2 | ^11.x | Boites de dialogue de confirmation |
| HttpClient | Angular | Appels HTTP vers l'API REST |

### Base de données
| Outil | Rôle |
|---|---|
| MongoDB | Base de données NoSQL |
| MongoDB Compass | Interface graphique de visualisation |

---

## Structure du projet

```
projet-restaurant/
|
|-- backend/
|   |-- config/
|   |   └── db.js                      <- Connexion a MongoDB
|   |-- controllers/
|   |   |-- plat.controller.js         <- CRUD plats + recherche + filtre
|   |   |-- categorie.controller.js    <- CRUD categories
|   |   └── commande.controller.js     <- CRUD commandes + calcul total
|   |-- models/
|   |   |-- plat.model.js              <- Schema Mongoose des plats
|   |   |-- categorie.model.js         <- Schema Mongoose des categories
|   |   └── commande.model.js          <- Schema Mongoose des commandes
|   |-- routes/
|   |   └── routes.js                  <- Toutes les routes API REST
|   |-- middleware/
|   |-- .env                           <- Variables d'environnement
|   |-- app.js                         <- Point d'entree du serveur
|   └── package.json
|
|-- frontend/
|   └── src/
|       └── app/
|           |-- components/
|           |   |-- header/            <- Barre de navigation
|           |   |-- liste-plats/       <- Liste + recherche + filtre + CRUD
|           |   |-- ajouter-plat/      <- Formulaire ajout plat
|           |   |-- modifier-plat/     <- Formulaire modification (pre-rempli)
|           |   |-- detail-plat/       <- Page detail d'un plat
|           |   |-- liste-categories/  <- Liste + suppression categories
|           |   |-- ajouter-categorie/ <- Formulaire ajout categorie
|           |   |-- liste-commandes/   <- Liste commandes + statut + total
|           |   └── ajouter-commande/  <- Nouvelle commande + calcul total
|           |-- services/
|           |   └── restaurant.service.ts  <- Centralisation des appels HTTP
|           |-- environments/
|           |   └── environment.ts     <- URL du backend
|           |-- app.routes.ts          <- Configuration du routing Angular
|           └── app.config.ts          <- Configuration HttpClient
|
└── README.md
```

---

## Collections MongoDB

### Collection principale : plats
```json
{
  "_id": "ObjectId",
  "nom": "Pizza Margherita",
  "description": "Tomate mozzarella basilic",
  "prix": 12.5,
  "categorie": "ObjectId -> reference vers categories",
  "disponible": true,
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-01-01T00:00:00.000Z"
}
```

### Collection secondaire : categories
```json
{
  "_id": "ObjectId",
  "nom": "Pizzas",
  "description": "Nos delicieuses pizzas maison",
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-01-01T00:00:00.000Z"
}
```

### Collection secondaire : commandes
```json
{
  "_id": "ObjectId",
  "items": [
    {
      "plat": "ObjectId -> reference vers plats",
      "quantite": 2,
      "prixUnitaire": 12.5
    }
  ],
  "total": 25.0,
  "statut": "en attente | en cours | terminee",
  "numeroTable": 5,
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-01-01T00:00:00.000Z"
}
```

---

## Routes API REST

### Plats

| Methode | Route | Description | Body requis |
|---|---|---|---|
| GET | /api/plats | Liste tous les plats | — |
| GET | /api/plats/:id | Detail d'un plat | — |
| GET | /api/plats/search?nom=xxx | Recherche par nom | — |
| GET | /api/plats/categorie/:id | Filtre par categorie | — |
| POST | /api/plats | Ajouter un plat | nom, description, prix, categorie |
| PUT | /api/plats/:id | Modifier un plat | nom, description, prix |
| DELETE | /api/plats/:id | Supprimer un plat | — |

### Categories

| Methode | Route | Description | Body requis |
|---|---|---|---|
| GET | /api/categories | Liste toutes les categories | — |
| GET | /api/categories/:id | Detail d'une categorie | — |
| POST | /api/categories | Ajouter une categorie | nom, description |
| PUT | /api/categories/:id | Modifier une categorie | nom |
| DELETE | /api/categories/:id | Supprimer une categorie | — |

### Commandes

| Methode | Route | Description | Body requis |
|---|---|---|---|
| GET | /api/commandes | Liste toutes les commandes | — |
| GET | /api/commandes/:id | Detail d'une commande | — |
| POST | /api/commandes | Creer une commande | items, numeroTable |
| PUT | /api/commandes/:id | Modifier le statut | statut |
| DELETE | /api/commandes/:id | Supprimer une commande | — |

---

## Installation et lancement

### Prerequis
- Node.js v18 ou superieur installe
- MongoDB installe et demarre
- Angular CLI installe globalement

```bash
npm install -g @angular/cli
```

### Lancer le Backend

```bash
# Aller dans le dossier backend
cd projet-restaurant/backend

# Installer les dependances
npm install

# Demarrer le serveur
nodemon app.js
```

Resultat attendu :
```
listening on port 3000
connected to database
```

### Lancer le Frontend

```bash
# Ouvrir un nouveau terminal
cd projet-restaurant/frontend

# Installer les dependances
npm install

# Demarrer l'application Angular
ng serve
```

Resultat attendu :
```
Local: http://localhost:4200/
```

### Acceder a l'application

Ouvrez votre navigateur sur :
```
http://localhost:4200
```

Important : les deux terminaux (backend + frontend) doivent tourner en meme temps.

---

## Fonctionnalites realisees

### Fonctionnalites obligatoires

| Fonctionnalite | Description |
|---|---|
| CRUD plats | Ajouter, lister, modifier, supprimer des plats |
| CRUD categories | Ajouter, lister, supprimer des categories |
| CRUD commandes | Creer, lister, modifier le statut, supprimer |
| Rattachement plat vers categorie | Un plat appartient a une categorie via populate() |
| Calcul du total | Calcule automatiquement a la creation de la commande |
| Recherche par nom | Recherche en temps reel avec $regex MongoDB |
| Filtre par categorie | Filtrage des plats par categorie selectionnee |
| Formulaire ajout | Formulaire reactif avec validation |
| Formulaire modification | Formulaire pre-rempli avec les donnees existantes (findById) |
| Page detail | Affichage complet d'un plat |
| Gestion des erreurs | Codes 400 (donnees manquantes) et 404 (non trouve) |
| Suppression confirmee | Confirmation avant suppression |

### Bonus realises

| Bonus | Description |
|---|---|
| SweetAlert2 | Boites de dialogue stylisees pour les confirmations |
| Bootstrap 5 | Interface responsive et moderne |
| populate() | Affichage du nom de la categorie dans la liste des plats |

---

## Gestion des erreurs

| Cas | Code HTTP | Message |
|---|---|---|
| Champ obligatoire manquant | 400 | content can not be empty |
| ID inexistant | 404 | Plat not found |
| Erreur serveur | 500 | Erreur loggee dans la console |

---

## Tests API

Toutes les routes ont ete testees avec Thunder Client (extension VS Code).

Operations testees :
- Create (POST) — ajout de donnees
- Read all (GET) — liste complete
- Read by id (GET/:id) — un seul element
- Update (PUT/:id) — modification
- Delete (DELETE/:id) — suppression
- Cas d'erreur — body vide retourne 400, ID inexistant retourne 404

---

## Realise par

Projet 8 — Gestion de commandes restaurant
Module : FullStack JS — MEAN Stack
Etablissement : Polytech Sousse
Annee universitaire : 2025-2026