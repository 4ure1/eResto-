# 🍽️ eResto — Plateforme de Réservation et de Commande dans des Restaurants

**Projet réalisé dans le cadre du cours de Dr. Lebian — Groupe 10**

🔗 **Démo en ligne :** [https://4ure1.github.io/eResto-/](https://4ure1.github.io/eResto-/)

---

## 1. Présentation du projet

**eResto** est une application web permettant aux clients de découvrir des restaurants près de chez eux, de consulter leurs menus, de passer commande en ligne et de réserver une table. Elle intègre également un **espace administrateur** destiné aux restaurateurs, leur permettant de gérer leur établissement au quotidien : commandes, menu, réservations, horaires, équipe, paramètres du restaurant et support.

Le site a été développé en **HTML, CSS et JavaScript natif (vanilla JS)**, sans framework, afin de mettre en pratique les fondamentaux du développement web front-end.

---

## 2. Structure du projet

```
eResto/
├── index.html                     → Page d'accueil
├── css/                           → Feuilles de style (une par fonctionnalité)
├── js/                            → Scripts JavaScript (un par fonctionnalité)
├── assets/images/                 → Visuels des restaurants et des plats
└── pages/
    ├── public/                    → Pages publiques (fiche restaurant, à propos)
    ├── auth/                      → Connexion / Inscription
    ├── client/                    → Espace client (liste des restaurants, tableau de bord)
    └── admin/                     → Espace administrateur (restaurateur)
```

Un fichier `js/app.js` centralise la logique commune à toutes les pages (état global de l'utilisateur connecté, fonctions utilitaires, base des chemins du site), et `css/main.css` définit le système de design global (couleurs, typographies, variables CSS) utilisé sur l'ensemble du site.

---

## 3. Fonctionnalités principales

| Fonctionnalité | Description |
|---|---|
| **Page d'accueil** | Présentation du concept, recherche rapide, sélection de restaurants populaires |
| **Liste des restaurants & fiche restaurant** | Parcours des restaurants disponibles, filtre/recherche, détail complet d'un restaurant (menu, avis, informations pratiques) |
| **Menu, panier et réservation** | Gestion du menu par le restaurateur, suivi des commandes (panier → commande), gestion des réservations de table et des horaires d'ouverture |
| **Connexion / Inscription** | Authentification des clients (création de compte, connexion) |
| **Espace Client** | Tableau de bord personnel : historique des commandes, réservations en cours, avis laissés |
| **Espace Employé / Équipe** | Gestion de l'équipe du restaurant côté administrateur |
| **Espace Admin** | Tableau de bord global du restaurateur, paramètres du restaurant (informations, horaires, notifications, facturation) et centre d'aide/support |

---

## 4. Répartition du travail — Groupe 10

| N° | Membre | Rôle / Partie développée |
|---|---|---|
| 1 | **Yaro Hawissi Leana Farida Yasmine** | Page d'accueil (structure, présentation du site, mise en avant des restaurants) et page "À propos" |
| 2 | **Konombo Pend-Wendé Stéphane Carlos** | Liste des restaurants et fiche détaillée d'un restaurant (menu affiché, avis, informations) |
| 3 | **Bingbouré Sidnomwendé Edith** | Menu (gestion des plats côté admin), panier/commandes, réservations de table et gestion des horaires |
| 4 | **Naon Lydie** | Connexion et inscription des clients, ainsi que l'espace personnel client (tableau de bord : commandes, réservations, avis) |
| 5 | **Tapsoba Aurel Stève Rélwindé** | Espace administrateur (tableau de bord admin, gestion de l'équipe), système de design global et harmonisation visuelle de l'ensemble du site, retouche des visuels (images des restaurants et des plats), paramètres du restaurant et centre d'aide/support |

Chaque membre a développé sa partie sur une branche Git dédiée (`feature/<nom>-<fonctionnalité>`), avant fusion dans la branche principale `main` via des Pull Requests, après relecture par le reste de l'équipe.

---

## 5. Comment lancer le projet

Le projet ne nécessite aucune installation ni serveur particulier :

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/4ure1/eResto-.git
   ```
2. Ouvrir le fichier `index.html` dans un navigateur (ou utiliser l'extension **Live Server** de VS Code pour un rendu optimal).

Aucune base de données externe n'est utilisée : les données (utilisateurs, commandes, réservations, paramètres) sont simulées et conservées localement dans le navigateur via `localStorage`, ce qui permet de tester l'ensemble du parcours utilisateur sans backend.

---

## 6. Organisation Git

- Le dépôt est hébergé sur GitHub : `https://github.com/4ure1/eResto-`
- Chaque membre a travaillé sur sa propre branche pour éviter les conflits
- Les fichiers partagés (`css/main.css`, `js/app.js`, `css/admin.css`) ont été mis en place en premier par le membre 5, servant de base commune aux autres membres
- Les contributions ont été fusionnées dans `main` après revue de code entre membres du groupe

---

*Document rédigé à l'attention de Dr. Lebian dans le cadre de l'évaluation du projet eResto — Groupe 10.*
