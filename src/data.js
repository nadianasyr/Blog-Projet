export const donneeArticles = [
  {
    id: 1,
    title: "JavaScript",
    author: "Brendan Eich",
    date: "15 Décembre 2026",
    description: "Découvrez les bases du langage JavaScript et son importance dans le développement web.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    contenu: `JavaScript est un langage de programmation très utilisé dans le développement web. Il permet de rendre les pages web interactives et dynamiques.
    1. Qu'est-ce que JavaScript ?
    JavaScript est un langage qui fonctionne principalement dans le navigateur. Il permet de modifier le contenu d'une page, de réagir aux actions des utilisateurs et de créer des animations.
    2. Pourquoi apprendre JavaScript ?
    JavaScript est indispensable pour les développeurs web. Il permet de créer des menus interactifs, des formulaires dynamiques et des applications modernes.
    3. Les principales fonctionnalités :
    - Les variables pour stocker des informations.
    - Les conditions pour prendre des décisions.
    - Les boucles pour répéter des instructions.
    - Les fonctions pour organiser le code.
    - Les événements pour réagir aux actions des utilisateurs.
    4. Conclusion :
    JavaScript est une technologie essentielle pour apprendre le développement web. Il constitue également une bonne base pour découvrir des bibliothèques comme React.
    `,
    commentaires: [
        { id: 1, nom: "Sara", texte: "Excellent article ! Les explications sont très claires." },
        { id: 2, nom: "Amine", texte: "Merci pour ce partage, j'ai appris beaucoup de choses." },
        { id: 3, nom: "Yasmine", texte: "JavaScript est vraiment intéressant à apprendre." },
        { id: 4, nom: "Omar", texte: "Très bon article pour les débutants." }
    ]
    },










    {
    id: 2,
    title: " PHP",
    author: "Rasmus Lerdorf",
    date: "16 Décembre 2026",
    description: "Apprenez comment PHP fonctionne et comment il permet de créer des applications web dynamiques.",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    contenu: `PHP est un langage de programmation utilisé principalement pour le développement web côté serveur.
    1. Qu'est-ce que PHP ?
    PHP signifie Hypertext Preprocessor. Il permet de créer des pages web dynamiques et de traiter les informations envoyées par les utilisateurs.
    2. Comment fonctionne PHP ?
    Le code PHP est exécuté sur le serveur. Le serveur traite les instructions puis envoie le résultat au navigateur sous forme de HTML.
    3. Les principales fonctionnalités :
    - Déclarer des variables.
    - Utiliser les conditions.
    - Créer des boucles.
    - Définir des fonctions.
    - Traiter les formulaires.
    - Communiquer avec une base de données.
    4. PHP et MySQL :
    PHP peut communiquer avec MySQL pour enregistrer, modifier et récupérer les données d'une application web.
    5. Conclusion :
    PHP est un langage important dans le développement web backend. Il permet de construire des applications dynamiques et de gérer les données des utilisateurs. 
    `,
    commentaires: [
        { id: 1, nom: "Nour", texte: "Un article très utile pour comprendre PHP." },
        { id: 2, nom: "Hamza", texte: "Les explications sont simples et faciles à comprendre." },
        { id: 3, nom: "Salma", texte: "J'aimerais découvrir plus d'exemples pratiques." },
        { id: 4, nom: "Youssef", texte: "Merci pour cet excellent contenu !" }
    ]
    },












    {
    id: 3,
    title: "React",
    author: "Jordan Walke",
    date: "17 Décembre 2026",
    description: "Découvrez React, ses composants, ses props et ses Hooks pour créer des interfaces modernes.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    contenu: `React est une bibliothèque JavaScript utilisée pour créer des interfaces utilisateur modernes et dynamiques.
    1. Qu'est-ce que React ?
    React permet de construire une application en utilisant des composants réutilisables. Chaque composant représente une partie de l'interface.
    2. Les composants :
    Un composant est une fonction qui retourne du JSX. Il permet de diviser une application en plusieurs petites parties.
    3. Les Props :
    Les Props permettent de transmettre des données d'un composant parent vers un composant enfant.
    4. Le Hook useState :
    useState permet de gérer l'état local d'un composant. Il permet de modifier les données et de mettre à jour automatiquement l'affichage.
    5. Le Hook useEffect :
    useEffect permet d'exécuter des opérations après le rendu du composant, comme récupérer des données depuis une API.
    6. Conclusion :
    React facilite la création d'interfaces interactives grâce aux composants, aux Props et aux Hooks.
    `,
    commentaires: [
        { id: 1, nom: "Imane", texte: "React est une bibliothèque très intéressante." },
        { id: 2, nom: "Mehdi", texte: "J'ai enfin compris le rôle des composants." },
        { id: 3, nom: "Lina", texte: "Très bon résumé sur les Hooks." },
        { id: 4, nom: "Anas", texte: "Un article clair et bien organisé." }
    ]
    },














  {
    id: 4,
    title: "Laravel",
    author: "Taylor Otwell",
    date: "18 Décembre 2026",
    description: "Explorez Laravel, un framework PHP qui facilite la création d'applications web structurées.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    contenu: `    Laravel est un framework PHP utilisé pour développer des applications web de manière organisée et efficace.
    1. Qu'est-ce que Laravel ?
    Laravel est basé sur PHP et utilise l'architecture MVC (Model, View, Controller).
    2. L'architecture MVC :
    - Model : gère les données et la communication avec la base de données.
    - View : représente l'interface affichée à l'utilisateur.
    - Controller : reçoit les requêtes et contrôle la logique de l'application.
    3. Les Routes :
    Les routes permettent de définir les URL et les actions qui seront exécutées lorsqu'un utilisateur visite une page.
    4. Blade :
    Blade est le moteur de templates de Laravel. Il permet de créer des vues HTML dynamiques.
    5. Eloquent ORM :
    Eloquent facilite la communication avec la base de données et permet de manipuler les informations à travers des modèles.
    6. Conclusion :
    Laravel facilite le développement d'applications web grâce à son organisation, ses outils et ses fonctionnalités intégrées.
    `,
    commentaires: [
        { id: 1, nom: "Meryem", texte: "Laravel facilite vraiment le développement web." },
        { id: 2, nom: "Ayoub", texte: "Merci pour les explications sur MVC." },
        { id: 3, nom: "Kawtar", texte: "J'aimerais voir un exemple complet avec Laravel." },
        { id: 4, nom: "Rania", texte: "Très intéressant pour les développeurs PHP." }
    ]
    },










    {
    id: 5,
    title: "HTML et CSS",
    author: "Tim Berners-Lee  - Håkon Wium Lie",
    date: "19 Décembre 2026",
    description: "Apprenez les bases de HTML et CSS pour créer et organiser des pages web.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    contenu: `    HTML et CSS sont deux technologies fondamentales pour créer des sites web.
    1. Qu'est-ce que HTML ?
    HTML signifie HyperText Markup Language. Il permet de structurer le contenu d'une page web avec des titres, des paragraphes, des images et des liens.
    2. Qu'est-ce que CSS ?
    CSS signifie Cascading Style Sheets. Il permet de modifier l'apparence d'une page web, comme les couleurs, les tailles, les espacements et les polices.3. La différence entre HTML et CSS :
    HTML définit la structure de la page, tandis que CSS s'occupe de sa présentation visuelle.
    4. Les principaux éléments HTML :
    - h1 pour les titres.
    - p pour les paragraphes.
    - img pour les images.
    - a pour les liens.
    - div pour organiser le contenu.
    5. Les principales propriétés CSS :
    - color pour la couleur du texte.
    - background pour l'arrière-plan.
    - margin pour les marges extérieures.
    - padding pour les espaces intérieurs.
    - display pour organiser les éléments.
    6. Conclusion :
    HTML et CSS travaillent ensemble pour créer des pages web bien structurées et agréables à utiliser.
    `,
    commentaires: [
        { id: 1, nom: "Hajar", texte: "HTML et CSS sont les bases indispensables du web." },
        { id: 2, nom: "Yassine", texte: "Un article simple et très bien expliqué." },
        { id: 3, nom: "Aya", texte: "J'aime beaucoup les exemples présentés." },
        { id: 4, nom: "Ilyas", texte: "Merci, ce contenu est parfait pour les débutants." }
    ]
    }

];
