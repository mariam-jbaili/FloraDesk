# 🌿 FloraDesk – Gestion intelligente d'une pépinière

## 📌 Présentation du projet

**FloraDesk** est une application web de gestion de pépinière qui permet de gérer efficacement un inventaire de plantes, de suivre les quantités en stock et de consulter des informations météorologiques.

L'application propose une interface simple, moderne et intuitive afin de faciliter la gestion quotidienne d'une pépinière.

## 🎯 Objectifs du projet

- Simplifier la gestion des plantes.
- Organiser les informations de l'inventaire.
- Faciliter le suivi des stocks.
- Automatiser les calculs statistiques.
- Améliorer la recherche et le tri des plantes.
- Consulter les conditions météorologiques pour adapter l'entretien des plantes.

## ✨ Fonctionnalités principales

### 🌱 Gestion des plantes (CRUD)

- Ajouter une nouvelle plante.
- Afficher les plantes sous forme de cartes.
- Modifier les informations d'une plante.
- Supprimer une plante avec confirmation.
- Gérer les informations suivantes :
  - Nom de la plante.
  - Nom scientifique.
  - Catégorie.
  - Exposition.
  - Prix.
  - Quantité.
  - Image.

### 🔎 Recherche, filtrage et tri

- Rechercher une plante par son nom ou son nom scientifique.
- Filtrer les plantes par catégorie.
- Trier par ordre alphabétique.
- Trier par prix croissant ou décroissant.
- Trier par quantité en stock croissante ou décroissante.
- Réinitialiser les filtres.

### 📊 Tableau de bord et statistiques

- Afficher le nombre de références.
- Calculer la quantité totale des plantes.
- Calculer la valeur totale du stock.
- Afficher le nombre de plantes disponibles.

### ⚠️ Gestion du stock critique

- Détecter automatiquement les plantes dont la quantité est inférieure ou égale à 5.
- Afficher un badge « Stock critique ».
- Présenter une liste des plantes concernées.

### 🌤️ Module météorologique

Grâce à l'API **Open-Meteo**, l'application permet de :

- Rechercher une ville.
- Afficher la température actuelle.
- Consulter la vitesse du vent.
- Consulter les précipitations.
- Obtenir des conseils adaptés aux conditions météorologiques.
- Actualiser les données météo.
- Gérer les erreurs de connexion et les villes introuvables.

### ✅ Validation des formulaires

- Vérifier les champs obligatoires.
- Valider les noms et les noms scientifiques.
- Vérifier le format du prix et de la quantité.
- Vérifier la validité de l'URL de l'image.
- Afficher des messages d'erreur adaptés.

## 🛠️ Technologies utilisées

| Technologie    | Utilisation                     |
| -------------- | ------------------------------- |
| HTML5          | Structure de l'application      |
| CSS3           | Design et mise en page          |
| JavaScript     | Interactivité et logique métier |
| JSON           | Données initiales des plantes   |
| Open-Meteo API | Données météorologiques         |
| Font Awesome   | Icônes                          |

## 📁 Structure du projet

```text
FloraDesk/
│
├── index.html
├── style.css
├── script.js
├── plants.json
└── assets/
    └── images/
```

*La structure peut être adaptée selon l'organisation réelle des fichiers du projet.*

## 🚀 Installation et lancement

1. Cloner le dépôt GitHub :

```bash
git clone https://github.com/mariam-jbaili/FloraDesk.git
```

2. Accéder au dossier :

```bash
cd FloraDesk
```

3. Ouvrir le projet avec Visual Studio Code.

4. Lancer l'application avec l'extension **Live Server**.

5. Ouvrir l'application dans le navigateur.

**Remarque :** Une connexion Internet est nécessaire pour récupérer les données météorologiques via l'API Open-Meteo et afficher les images hébergées en ligne.

## 🎨 Identité visuelle

FloraDesk adopte une identité visuelle inspirée de la nature :

- Vert sauge.
- Vert forêt.
- Blanc cassé.
- Design minimaliste et élégant.
- Interface claire et intuitive.

## 🔮 Perspectives d'amélioration

- Intégrer une base de données.
- Ajouter un système d'authentification.
- Mettre en place un historique des mouvements de stock.
- Ajouter une gestion multi-utilisateurs.
- Améliorer les fonctionnalités de gestion des stocks.

## 👩‍💻 Réalisation

Projet réalisé dans le cadre de la formation **YouCode**.

**Nom du projet :** FloraDesk
**Domaine :** Développement Web
**GitHub :** [https://github.com/mariam-jbaili/FloraDesk](https://github.com/mariam-jbaili/FloraDesk)

---

🌿 **FloraDesk – Simplifiez la gestion de votre pépinière !**

