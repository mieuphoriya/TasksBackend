Description
Il s’agit d’une API REST pour la gestion des tâches.
Le projet est entièrement conteneurisé et s’exécute via Docker avec MongoDB.

Après le démarrage, sont disponibles :
Backend API sur http://localhost:5000

MongoDB à l’intérieur du réseau Docker

Exigences
Avant le lancement, Docker doit être installé sur la machine.

Vérification de l’installation :

docker -v
docker compose version

Si Docker n’est pas installé, installez-le depuis le site officiel de Docker.

Étape 1. Clonage du projet

Exécutez dans le terminal :

git clone <URL_du_dépôt>
cd backend

Assurez-vous que les fichiers suivants se trouvent à la racine du projet :

Dockerfile
docker-compose.yml
package.json
server.js

Étape 2. Lancement du projet

Dans le dossier racine du projet, exécutez :

docker compose up --build

Cette commande effectue les actions suivantes :

Construit l’image Docker du backend à partir du Dockerfile

Télécharge l’image MongoDB

Crée un réseau Docker

Démarre le conteneur MongoDB

Démarre le conteneur backend

Connecte le backend à MongoDB

Après un démarrage réussi, le serveur sera accessible à l’adresse :

http://localhost:5000

Fonctionnement de la connexion à la base de données

Dans docker-compose.yml, deux services sont définis :

mongo
backend

Ils fonctionnent dans le même réseau Docker.

Le backend se connecte à MongoDB via la chaîne de connexion :

mongodb://mongo:27017/mately

Où mongo est le nom du service de base de données à l’intérieur du réseau Docker.

Important : à l’intérieur de Docker, il est impossible d’utiliser 127.0.0.1 pour se connecter à MongoDB.

Vérification du fonctionnement

Pour obtenir la liste des tâches :

Ouvrez dans le navigateur :

http://localhost:5000/api/tasks

Pour lancer la génération de tâches :

Envoyez une requête POST à :

http://localhost:5000/api/simulate

Déploiement sur n’importe quelle machine

Pour lancer le projet sur une autre machine, il faut :

Installer Docker

Cloner le dépôt

Exécuter la commande :

docker compose up --build

Aucune configuration supplémentaire n’est nécessaire.