# 🏦 Application de Gestion Bancaire Digitale (Digital Banking)

Ce projet est une solution complète de gestion bancaire (Digital Banking) développée en deux parties : un **Backend robuste en Spring Boot** et un **Frontend moderne et dynamique en Angular 17+**. 

L'application simule les opérations essentielles d'une banque moderne et offre une interface utilisateur élégante (UI) entièrement en français.

---

## 🚀 Fonctionnalités du Projet

### ⚙️ Partie 1 : Backend (API RESTful avec Spring Boot)
L'API Backend gère toute la logique métier et la persistance des données.
- **Gestion des Clients** : Création, modification, suppression, et **recherche dynamique par mots-clés**.
- **Gestion des Comptes** : 
  - Comptes Courants (avec gestion du découvert).
  - Comptes Épargnes (avec calcul du taux d'intérêt).
- **Opérations Bancaires Réelles** : Débits, Crédits et Virements inter-comptes avec vérification des soldes (règles métier).
- **Historique** : Consultation de l'historique détaillé et paginé des transactions d'un compte.
- **Architecture Propre** : Séparation stricte en couches (Entities, Repositories, Services, DTOs, RestControllers) et gestion centralisée des exceptions (`RestControllerAdvice`).

### 💻 Partie 2 : Frontend (Client Web avec Angular)
Le client Web consomme notre API RESTful et offre une interface "Premium" et intuitive.
- **Design Moderne (Glassmorphism)** : Interface élégante avec des cartes semi-transparentes, des ombres douces et une palette de couleurs vibrantes.
- **Tableau de Bord Clients** : Liste des clients sous forme de cartes et **barre de recherche instantanée**.
- **Création de Clients** : Formulaire réactif avec validation en temps réel.
- **Tableau de Bord des Comptes (Dashboard)** : 
  - Affichage des détails d'un compte et de son solde.
  - Historique paginé des opérations bancaires avec badges colorés.
  - Panneau interactif (radio buttons) pour effectuer instantanément des Débits, Crédits ou Virements vers d'autres comptes.

---

## 🛠️ Technologies Utilisées

### Backend
- **Java 17** & **Spring Boot 3**
- **Spring Data JPA / Hibernate**
- **Base de données H2** (en mémoire)
- **Lombok** (pour réduire le code boilerplate)
- **Swagger (Springdoc OpenAPI)** (pour la documentation des Web Services)

### Frontend
- **Angular 17+** (Framework SPA avec composants *standalone*)
- **TypeScript** (Typage strict calqué sur nos DTOs Java)
- **Vanilla CSS** (Design sur-mesure sans framework lourd)

---

## 🏃‍♂️ Comment lancer le projet sur votre machine ?

C'est très simple ! L'application est configurée pour fonctionner directement (Plug & Play).

### Étape 1 : Démarrer le Backend (Spring Boot)
1. Assurez-vous d'avoir Java 17 et Maven.
2. Ouvrez votre terminal et naviguez dans le dossier `digital-banking` :
   ```bash
   cd digital-banking
   mvn spring-boot:run
   ```
*(La base de données est automatiquement remplie avec quelques clients et opérations par défaut pour vos tests).*

### Étape 2 : Démarrer le Frontend (Angular)
1. Assurez-vous d'avoir Node.js installé.
2. Ouvrez un second terminal et naviguez dans le dossier `digital-banking-web` :
   ```bash
   cd digital-banking-web
   npm install
   npm start
   ```
*(Nous utilisons `npx ng serve` en interne pour éviter tout conflit avec vos installations globales d'Angular).*

---

## 🧪 Tester l'Application

- **L'Application Web (Angular)** : Rendez-vous sur **[http://localhost:4200](http://localhost:4200)** pour utiliser l'interface graphique.
- **Documentation de l'API (Swagger)** : Rendez-vous sur **[http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)** pour explorer et tester directement tous nos Web Services.
- **Console Base de Données (H2)** : Rendez-vous sur **[http://localhost:8080/h2-console](http://localhost:8080/h2-console)** (URL JDBC: `jdbc:h2:mem:digitalbanking`, Utilisateur: `sa`, Mot de passe: *vide*).

---
*Ce projet a été développé de manière itérative, en suivant les meilleures pratiques d'ingénierie logicielle pour offrir un code clair, maintenable et une expérience utilisateur optimale.*
