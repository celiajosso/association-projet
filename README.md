# <img src="resources/logo_charitea.jpg" width="25"/> Charitea

## Vidéo de démonstration

Vidéo : [ici](https://drive.google.com/file/d/1xvTb8bdUyxTJCh8RdtyT5b1miKtSp9fH/view?usp=sharing)

## Présentation

### Principe

Charitea est une application web conçue pour simplifier la gestion des utilisateurs et des associations via une interface utilisateur.

Les principales pages sont :

1. Page de connexion

2. Page d'inscription

3. Pages de gestion du profil utilisateur (visualisation et modifications de ses informations personnelles)

4. Page de liste des utilisateurs (recherche possible)

5. Page de liste des associations (recherche possible)

6. Exploration du profil d'un utilisateur (nom d'utilisateur, nom, prénom, âge et associations dont il fait partie)

7. Exploration des associations (nom, membres, procès verbaux et modifications possibles si admininistrateur : insertion, suppression modification, possiblité de voter pour un procès verbal si membre)

### API

Voici les endpoints disponibles sur notre application :

#### utilisateurs

- GET /users : Récupérer tous les utilisateurs

- POST /users : Créer un nouvel utilisateur

- GET /users/{id} : Récupérer un utilisateur spécifique par son ID

- PUT /users/{id} : Mettre à jour un utilisateur par son ID

- DELETE /users/{id} : Supprimer un utilisateur par son ID

#### rôles

- GET /roles : Récupérer tous les rôles

- POST /roles : Créer un nouveau rôle pour utilisateur, une association et un nom de rôle donné

- GET /roles/{idUser}/{idAsso} : Récupère le rôle associé pour un utilisateur donné dans une association donnée

- PUT /roles/{idUser}/{idAsso} : Modifie le rôle d'un utilisateur donné dans une association donnée

- DELETE /roles/{idUser}/{idAsso} : Supprime le rôle d'un utilisateur donné dans une association donnée

#### associations

- GET /associations : Récupérer toutes les associations

- POST /associations : Créer une nouvelle association

- GET /associations/{id} : Récupérer une association spécifique par son ID

- PUT /associations/{id} : Mettre à jour une association par son ID

- DELETE /associations/{id} : Supprimer une association par son ID

- GET /associations/{id}/members : Récupérer les membres d’une association spécifique

- GET /associations/{id}/minutes : Récupérer les procès verbaux d’une association spécifique

#### procès-verbaux

- GET /minutes : Récupérer tous les procès-verbaux

- POST /minutes : Créer un nouveau procès-verbal

- GET /minutes/{id} : Récupérer un procès-verbal spécifique par son ID

- PUT /minutes/{id} : Mettre à jour un procès-verbal par son ID

- DELETE /minutes/{id} : Supprimer un procès-verbal par son ID

- GET /minutes/{id}/voters : Récupérer les votants d’un procès-verbal spécifique

- POST /minutes/{id}/vote : Voter à un procès-verbal

- POST : /minutes/{id}/unvote : Dé-voter à un procès-verbal

#### authentification

- POST /auth/login : Connexion d’un utilisateur

## Adaptations par rapport à la version initialement proposée

### Quand je m'inscris, je suis login directement

Pas besoin de se login lorsque l'on s'incrit !

### Droits particuliers sur les associations

L'administrateur a tous les droits sur l'association

- Sur l'association : changer le nom de l'association, supprimer l'association

- Sur les utilisateurs : ajouter un utilisateur et son rôle associé, modifier le rôle du user, supprimer le user

- Sur les procès-verbaux : ajouter un procès-verbal avec son contenu, supprimer le procès-verbal, voter le procès-verbal, dévoter le procès verbal

Les seuls droits des autres membres sont :

- Voter le procès-verbal

- Dévoter le procès verbal

### Stockage de la date de naissance

Initialement, l’âge des utilisateurs était stocké dans la base de données. Nous avons choisi de remplacer cela par la date de naissance. Cela permet de calculer dynamiquement l’âge des utilisateurs sans avoir à mettre à jour manuellement leur fiche à chaque anniversaire. Ce choix améliore la fiabilité et la maintenabilité des données utilisateur.

### Contraintes sur mot de passe

Nous avons mis des contraintes sur les mots de passe. Les voici :

- 12 à 128 caractères
- Au moins une lettre minuscule
- Au moins une lettre majuscule
- Au moins un chiffre
- Au moins un caractère spécial

### Message informatif

A certaines actions de l'utilisateur, certains messages apparaissent en bas à droite pour le notifier de leur succès ou de leur échec.

Exemples de succès :

- Compte créé
- Profil modifié
- Association créee / supprimée
- Utilisateur ajouté / enlevé de l'association
- Procès verbal voté
- ...

Exemples d'échecs :

- Nom d'association déjà pris
- Nom d'utilisateur déjà pris
- Contraintes non respectées sur le mot de passe
- Champs obligatoires non remplis
- ...

### Prettier

Nous avons intégré Prettier pour garantir des conventions de style uniformes sur tout le projet. Les règles de formatage sont automatiquement appliquées à chaque commit grâce à une configuration pré-commit. Vous trouverez les fichiers de configuration dans : `.prettierrc` et `.pre-commit-config.yml`

### Mode jour / mode nuit

Nous avons généré une palette de couleur pour gérer le mode clair et le mode sombre, à partir d'une couleur dominante : le vert. Cela permet de garantir une identité visuelle cohérente que l'on soit en mode clair ou en mode sombre.

### Vérification sur les formulaires

Voici les vérifications que nous faisons sur nos formulaires :

- Champs obligatoires (mentionnés dans la page des formulaires)

- Respect des contraintes sur le mot de passe

- Date de naissance correspondant à un âge supérieur à 18 ans

- Mot de passe et confirmation de mot de passe identiques

### Changements dynamiques sur l'interface front

Tout changement effectué par l'utilisateur sera actualisé dans la base de données ainsi que dans l'interface web sans avoir besoin de réactualiser la page.

## Technos

Voici les dépendances communes au frontend et au backend :

- npm : au moins version 8
- node : au moins version 20

### Backend

Le backend utilise NestJS (V10).

### Frontend

Le frontend est développé avec Angular CLI (V19).

Pour simplifier le style, nous avons utilisé TailwindCSS (V4 beta).

## Lancer le projet

### Prérequis

Avant de commencer, assurez-vous d’avoir des versions compatibles à celles citées ci-dessus.

### Lancement du projet

#### Dépendances du backend

1. Ouvrir un terminal et se placer dans le répertoire `fr-administration`

```bash
cd fr-administration
```

2. Installer les dépendances

```bash
npm install
```

#### Dépendances du frontend

1. Ouvrir un terminal et se placer dans le répertoire `fr-frontend`

```bash
cd fr-frontend
```

2. Installer les dépendances

```bash
npm install
```

#### Lancement du serveur

1. Installer les dépendances à la racine du projet :

```bash
npm install
```

2. Grâce à la mise en place d'un concurrent, nous pouvons lancer simultanément le frontend et le backend. Lancer les serveurs frontend et backend simultanément, à la racine du projet :

```bash
npm run start
```

3. Accéder au backend (`http://localhost:3000`) et au frontend (`http://localhost:4200`)
