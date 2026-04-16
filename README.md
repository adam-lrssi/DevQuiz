# 🧠 DevQuiz - Plateforme de Quiz Full Stack

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Lucide React](https://img.shields.io/badge/Lucide_React-FF69B4?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)

**DevQuiz** est une application interactive conçue pour tester les compétences des développeurs sur différents niveaux de difficulté. Ce projet démontre ma capacité à créer une interface utilisateur moderne (UI/UX), à gérer une logique d'état complexe et à structurer des données dynamiques.

---

## 🚀 Fonctionnalités

- 🎮 **Système de Niveaux** : Choix entre Débutant, Intermédiaire et Expert.
- 🎲 **Génération Aléatoire** : Algorithme de mélange (Shuffle) pour des quiz uniques à chaque session (tirage de 10 questions parmi 90).
- ⚡ **Feedback Immédiat** : Validation visuelle instantanée des réponses (Vert/Rouge).
- 📱 **Responsive Design** : Entièrement optimisé pour mobile, tablette et desktop grâce à Tailwind CSS.

## 🛠️ Stack Technique

- **Frontend** : React.js (Hooks, Functional Components)
- **Routage** : React Router 6
- **Styling** : Tailwind CSS (Variables CSS personnalisées)
- **Icons** : Lucide React

## 📂 Structure du Projet

```text
├── frontend/
│   ├── src/
│   │   ├── components/  # Composants réutilisables (Quiz, UI)
│   │   ├── Pages/       # Pages principales (Home, Quiz)
│   │   ├── data/        # Pool de questions (90 questions)
│   │   └── index.css    # Configuration Tailwind et variables
└── public/              # Assets (Favicon, Manifest)
