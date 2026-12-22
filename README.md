# RAPPORT DE PROJET (Blog avec React Router)

## Table des matières

1. [Introduction générale](#introduction-générale)
2. [Architecture technique du projet](#architecture-technique-du-projet)
3. [Prérequis](#prérequis)
4. [Installation et configuration du projet](#installation-et-configuration-du-projet)
   - [Création du projet](#création-du-projet)
   - [Installation des dépendances](#installation-des-dépendances)
   - [Lancement du projet](#lancement-du-projet)
5. [Partie Front-end (React)](#partie-front-end-react)
   - [Structure de l'application](#structure-de-lapplication)
   - [Page d'accueil (Home)](#page-daccueil-home)
   - [Page des articles (Articles)](#page-des-articles-articles)
   - [Page des détails d’un article (Details)](#page-des-détails-dun-article-details)
   - [Composant principal (App)](#composant-principal-app)
   - [Layout et navigation](#layout-et-navigation)
   - [Page introuvable (404)](#page-introuvable-404)
   - [Mise en forme et design (CSS)](#mise-en-forme-et-design-css)
   - [Gestion des données locales (data.js)](#gestion-des-données-locales-datajs)
6. [Test de l’application](#test-de-lapplication)
7. [Conclusion générale](#conclusion-générale)

---

## Introduction générale

Dans le cadre de notre formation en Développement Digital, option Web Full Stack, nous avons réalisé une application web de type Blog en utilisant la bibliothèque React et React Router.

Ce projet a pour objectif de développer une application permettant aux utilisateurs de consulter des articles sur différents sujets liés au développement web, notamment JavaScript, PHP, React, Laravel, HTML et CSS.

L'application offre plusieurs fonctionnalités, telles que l'affichage des articles, la consultation des détails de chaque article, ainsi que l'ajout et la suppression des commentaires.

Ce projet nous a permis de mettre en pratique plusieurs concepts fondamentaux de React, notamment les composants, les props, les hooks, la gestion de l'état avec useState et la navigation entre les pages avec React Router.

## Architecture technique du projet

![Architecture technique du projet](images/page-03%20(1).jpg)

## Prérequis

- HTML5
- CSS3
- JavaScript
- React
- React Router
- useState
- npm

## Installation et configuration du projet

Pour commencer le développement de notre application Blog, nous avons suivi les étapes suivantes :

### Création du projet

Nous avons créé un projet React en utilisant Vite avec la commande suivante :

```bash
npm create vite@latest Blog-Projet
```

### Installation des dépendances

Après la création du projet, nous avons installé les dépendances nécessaires :

```bash
npm install
```

Nous avons également installé React Router pour gérer la navigation entre les pages :

```bash
npm install react-router
```

### Lancement du projet

Pour démarrer l'application en mode développement, nous avons utilisé la commande :

```bash
npm run dev
```

Cette commande permet de lancer le serveur de développement et d'accéder à l'application à travers un navigateur web.

## Partie Front-end (React)

La partie Front-end représente l'interface utilisateur de notre application Blog. Elle a été développée avec React, JavaScript, HTML5 et CSS3.

L'application est organisée en plusieurs composants permettant de faciliter le développement et la réutilisation du code.

### Structure de l'application

Le projet est organisé en plusieurs fichiers :

- **App.jsx** : Composant principal qui configure les routes de l'application.
- **Layout.jsx** : Définit la structure générale de l'application avec le Header, la navigation et le Footer.
- **Home.jsx** : Représente la page d'accueil.
- **Articles.jsx** : Affiche la liste des articles.
- **Details.jsx** : Affiche les détails d'un article et permet de gérer les commentaires.
- **Introuvable.jsx** : Affiche la page d'erreur 404.
- **data.js** : Contient les données locales des articles.
- **App.css** : Contient les styles de l'application.

### Page d'accueil (Home)

La page d'accueil représente la première interface de notre application Blog.

Elle contient :

- Un titre de bienvenue : « Bienvenue dans notre Blog ! »
- Une présentation des sujets abordés dans le blog, notamment JavaScript, PHP, React, Laravel, HTML et CSS.
- Un lien « Découvrir les articles » permettant à l'utilisateur d'accéder à la liste des articles.

Cette page permet d'accueillir les utilisateurs et de faciliter leur navigation dans l'application.

![Code de la page Home](images/page-05.png)

### Page des articles (Articles)

Cette page permet d'afficher la liste des articles disponibles dans notre application Blog.

Les articles sont récupérés à partir du fichier local data.js et affichés sous forme de cartes grâce à la méthode map() de JavaScript.

Chaque carte contient :

- Une image représentant l'article.
- Le titre de l'article.
- Le nom de l'auteur.
- Une description de l'article.
- Un lien « Voir Details » permettant d'accéder à la page détaillée de l'article.

La navigation vers les détails est réalisée à l'aide du composant Link de React Router, en utilisant l'identifiant de chaque article.

![Code de la page Articles](images/page-06.png)

### Page des détails d’un article (Details)

Cette page permet à l'utilisateur de consulter toutes les informations relatives à un article sélectionné.

L'identifiant de l'article est récupéré à partir de l'URL grâce au Hook useParams(). Ensuite, la méthode find() permet de rechercher l'article correspondant dans la liste des articles.

La page contient les éléments suivants :

- L'image de l'article.
- Le titre et le nom de l'auteur.
- La date de publication.
- Une description de l'article.
- Le contenu complet de l'article.
- Un lien permettant de retourner à la liste des articles.

**Gestion des commentaires :**

Cette page permet également aux utilisateurs d'interagir avec les articles grâce aux fonctionnalités suivantes :

- Afficher les commentaires existants.
- Ajouter un nouveau commentaire en saisissant un nom et un texte.
- Supprimer un commentaire créé par l'utilisateur.

La gestion des commentaires et des champs de saisie est réalisée avec le Hook useState() de React.

![Code de gestion des commentaires](images/page-07.png)

![Code complémentaire de Details](images/page-07-2.png)

![Code complémentaire du projet](images/page-08.png)

### Composant principal (App)

Le composant App représente le point d'entrée principal de notre application.

Il permet de configurer la navigation entre les différentes pages grâce aux composants BrowserRouter, Routes et Route de React Router.

Il utilise également le Hook useState() pour gérer la liste des articles et transmettre les données aux composants Articles et Details à l'aide des Props.

Les principales routes configurées sont :

- `/` : Page d'accueil.
- `/articles` : Liste des articles.
- `/articles/:id` : Détails d'un article.
- `*` : Page introuvable (404).

![Code du composant App](images/page-08-2.png)

### Layout et navigation

Le composant Layout représente la structure générale de notre application Blog.

Il est composé de trois parties principales :

- **Header** : Contient le logo Blog et le menu de navigation.
- **Main** : Contient Outlet, qui permet d'afficher la page demandée selon la route sélectionnée.
- **Footer** : Affiche le texte « Blog articles-nasyr ».

Pour gérer la navigation, nous avons utilisé les composants NavLink et Outlet de React Router.

Le composant NavLink permet de naviguer entre la page d'accueil et la liste des articles, tandis que Outlet affiche le contenu de chaque page à l'intérieur du Layout.

![Code du composant Layout](images/page-09.png)

### Page introuvable (404)

La page introuvable permet de gérer les routes qui n'existent pas dans notre application.

Lorsque l'utilisateur accède à une URL incorrecte ou inexistante, l'application affiche une page d'erreur 404.

Cette page contient :

- Le code d'erreur 404.
- Un message « Page introuvable ».
- Une explication indiquant que la page demandée n'existe pas.
- Un lien « Retour à l'accueil » permettant de revenir à la page principale.

Cette fonctionnalité est gérée avec React Router grâce à une route spéciale utilisant path="*".

![Code de la page Introuvable](images/page-10.png)

### Mise en forme et design (CSS)

Le design de notre application Blog a été réalisé avec CSS3 afin d'améliorer l'apparence et l'expérience utilisateur.

Nous avons utilisé CSS pour :

- Organiser et structurer les éléments des différentes pages.
- Personnaliser les couleurs, les polices et les tailles des textes.
- Créer des cartes pour afficher les articles.
- Styliser les images, les boutons et les liens.
- Ajouter des effets visuels au survol des éléments avec :hover.
- Améliorer la présentation des pages Home, Articles, Details et Introuvable.

Le fichier App.css contient les styles utilisés pour personnaliser l'interface de l'application.

### Gestion des données locales (data.js)

Le fichier data.js permet de stocker les données des articles sous forme d'un tableau JavaScript appelé donneeArticles.

L'application contient cinq articles qui abordent différents sujets liés au développement web : JavaScript, PHP, React, Laravel, HTML et CSS.

Chaque article contient les informations suivantes :

- **id** : identifiant de l'article.
- **title** : titre de l'article.
- **author** : nom de l'auteur.
- **date** : date de publication.
- **description** : courte présentation de l'article.
- **image** : image associée à l'article.
- **contenu** : contenu détaillé de l'article.
- **commentaires** : liste des commentaires associés à l'article.

Les données sont exportées avec `export const donneeArticles` afin de pouvoir être importées dans le composant principal App.jsx.

Cette organisation permet de séparer les données du code des composants et de faciliter leur utilisation dans les différentes pages de l'application.

![Code des données locales data.js](images/page-11.png)

## Test de l’application

Après le développement de l'application Blog, plusieurs tests ont été réalisés afin de vérifier le bon fonctionnement de ses différentes fonctionnalités.

Les tests effectués sont les suivants :

- **Navigation** : vérifier le passage entre la page d'accueil et la liste des articles.

![Test de la page d'accueil](images/page-12.png)

- **Affichage des articles** : vérifier que les cinq articles s'affichent correctement.

![Test de l'affichage des articles](images/page-13.jpg)

- **Détails d'un article** : vérifier l'affichage du contenu correspondant à l'article sélectionné.

![Test des détails d'un article](images/page-13-2.jpg)

- **Ajout des commentaires** : vérifier la possibilité d'ajouter un commentaire avec un nom et un texte.

![Test de l'ajout des commentaires](images/page-14.png)

- **Suppression des commentaires** : vérifier le fonctionnement du bouton de suppression.

![Test de la suppression des commentaires](images/page-14-2.png)

- **Page introuvable** : vérifier l'affichage de la page 404 lorsqu'une adresse incorrecte est saisie.

![Test de la page introuvable 404](images/page-15.png)

Les tests ont permis de vérifier le bon fonctionnement des principales fonctionnalités de l'application.

## Conclusion générale

La réalisation de ce projet Blog avec React Router m'a permis de mettre en pratique les connaissances acquises durant ma formation en Développement Digital.

Ce projet m'a permis de comprendre l'utilisation des composants React, des Props, du Hook useState et de React Router pour créer une application web avec plusieurs pages.

J'ai également appris à afficher des données locales, à gérer les commentaires et à améliorer l'interface avec CSS.

Cette expérience m'a permis de renforcer mes compétences en développement web et d'améliorer ma compréhension de React.

Enfin, ce projet représente une étape importante dans mon apprentissage et me motive à réaliser des applications web plus complètes à l'avenir.
