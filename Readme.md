# 🚀 Quiz Développeur - Application Interactive

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

Une application de quiz interactive conçue pour tester les connaissances des développeurs en programmation web. Interface moderne, responsive et intuitive avec système de scoring et animations.

## ✨ Fonctionnalités

### Fonctionnalités principales
- 🎯 **20 questions** sur le développement web et la programmation
- ⏱️ **Timer de 30 secondes** par question avec alerte visuelle
- ✅ **Feedback immédiat** après chaque réponse
- 📊 **Système de scoring** avec statistiques détaillées
- 🏆 **Sauvegarde du meilleur score** en local storage
- 🔄 **Recommencer le quiz** sans recharger la page
- 📱 **Design responsive** pour mobile, tablette et desktop

### Bonus implémentés
- ⏰ Timer avec compte à rebours et animation d'alerte
- 🎨 Animations visuelles pour les bonnes/mauvaises réponses
- 💾 Stockage local du meilleur score avec LocalStorage
- 🎭 Barre de progression animée
- 🌈 Design moderne avec dégradés et effets visuels
- 📈 Statistiques détaillées (précision, bonnes/mauvaises réponses)

## 📸 Aperçu

```
┌─────────────────────────────────────┐
│      🚀 Quiz Développeur            │
│   Testez vos connaissances en       │
│       programmation                 │
│                                     │
│   🏆 Meilleur score : 16/20        │
│                                     │
│     [Commencer le Quiz]             │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ [=========>        ] Question 3/20  │
│                        ⏱️ 25s       │
│                                     │
│ Quelle méthode permet d'ajouter    │
│ un élément à la fin d'un tableau?  │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ A  push()                   │   │
│  ├─────────────────────────────┤   │
│  │ B  pop()                    │   │
│  ├─────────────────────────────┤   │
│  │ C  shift()                  │   │
│  ├─────────────────────────────┤   │
│  │ D  unshift()                │   │
│  └─────────────────────────────┘   │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│      Quiz Terminé ! 🎉              │
│                                     │
│         ┌─────────┐                 │
│         │   16    │                 │
│         │   /20   │                 │
│         └─────────┘                 │
│                                     │
│  🌟 Excellent travail !             │
│     Très bien joué !                │
│                                     │
│  Bonnes réponses     16             │
│  Mauvaises réponses   4             │
│  Précision           80%            │
│                                     │
│      [Recommencer]                  │
└─────────────────────────────────────┘
```

## 🚀 Installation et utilisation

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Aucune dépendance externe requise

### Installation

1. **Cloner le repository**
```bash
git clone https://github.com/votre-username/quiz-developpeur.git
cd quiz-developpeur
```

2. **Ouvrir le projet**
```bash
# Option 1: Double-cliquer sur index.html

# Option 2: Utiliser un serveur local
python -m http.server 8000
# Puis ouvrir http://localhost:8000

# Option 3: Utiliser Live Server (VS Code)
# Clic droit sur index.html > Open with Live Server
```

### Utilisation

1. **Démarrer le quiz**
   - Cliquez sur "Commencer le Quiz" sur la page d'accueil

2. **Répondre aux questions**
   - Vous avez 30 secondes par question
   - Cliquez sur votre réponse
   - Un feedback s'affiche immédiatement

3. **Consulter les résultats**
   - À la fin du quiz, consultez votre score et vos statistiques
   - Votre meilleur score est sauvegardé automatiquement

4. **Recommencer**
   - Cliquez sur "Recommencer" pour refaire le quiz

## 🛠️ Technologies utilisées

| Technologie | Description |
|-------------|-------------|
| **HTML5** | Structure sémantique et accessible |
| **CSS3** | Design moderne avec animations et responsive |
| **JavaScript ES6+** | Logique interactive, timer et gestion d'état |
| **LocalStorage API** | Sauvegarde du meilleur score |

### Caractéristiques techniques

- ✅ **Vanilla JavaScript** - Aucun framework requis
- ✅ **CSS Grid & Flexbox** - Layout moderne et flexible
- ✅ **CSS Variables** - Thématisation facile
- ✅ **Mobile-first** - Design responsive optimisé
- ✅ **Animations CSS** - Feedback visuel fluide
- ✅ **LocalStorage** - Persistance des données
- ✅ **Code modulaire** - Fonctions réutilisables

## 📁 Structure du projet

```
quiz-developpeur/
│
├── index.html          # Structure HTML principale
├── style.css           # Styles et animations
├── script.js           # Logique JavaScript
└── README.md           # Documentation
```

## 🎨 Personnalisation

### Modifier les questions

Éditez le tableau `quizData` dans `script.js` :

```javascript
const quizData = [
    {
        question: "Votre question ici ?",
        answers: [
            "Réponse A",
            "Réponse B",
            "Réponse C",
            "Réponse D"
        ],
        correct: 0  // Index de la bonne réponse (0-3)
    },
    // Ajoutez d'autres questions...
];
```

### Modifier le temps par question

Dans `script.js`, changez la valeur de `timeLeft` :

```javascript
let timeLeft = 30; // Modifier cette valeur (en secondes)
```

### Personnaliser les couleurs

Modifiez les variables CSS dans `style.css` :

```css
:root {
    --primary-color: #6366f1;     /* Couleur principale */
    --success-color: #10b981;     /* Couleur succès */
    --error-color: #ef4444;       /* Couleur erreur */
    --bg-color: #0f172a;          /* Fond */
    --card-bg: #1e293b;           /* Fond des cartes */
}
```

## 📱 Compatibilité

| Navigateur | Version minimale | Support |
|------------|------------------|---------|
| Chrome | 60+ | ✅ Complet |
| Firefox | 60+ | ✅ Complet |
| Safari | 12+ | ✅ Complet |
| Edge | 79+ | ✅ Complet |
| Opera | 47+ | ✅ Complet |

## 🔧 Fonctionnalités avancées

### LocalStorage
Le meilleur score est automatiquement sauvegardé dans le navigateur :
```javascript
localStorage.setItem('bestScore', score);
```

### Timer avec alerte visuelle
Le timer change de couleur quand il reste moins de 10 secondes :
```javascript
if (timeLeft <= 10) {
    timerElement.classList.add('warning');
}
```

### Animations CSS
Animations fluides pour les réponses :
- Effet de validation pour les bonnes réponses
- Effet de vibration pour les mauvaises réponses
- Transitions douces entre les écrans

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créez une branche (`git checkout -b feature/amelioration`)
3. Committez vos changements (`git commit -m 'Ajout d'une fonctionnalité'`)
4. Push vers la branche (`git push origin feature/amelioration`)
5. Ouvrez une Pull Request

## 📝 Idées d'améliorations

- [ ] Ajouter plus de questions et catégories
- [ ] Système de difficulté (facile, moyen, difficile)
- [ ] Mode multijoueur
- [ ] Graphiques de progression
- [ ] Partage des résultats sur les réseaux sociaux
- [ ] Mode sombre/clair
- [ ] Support multilingue
- [ ] Leaderboard global

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

Créé avec ❤️ pour la communauté des développeurs

## 🙏 Remerciements

- Design inspiré par les tendances UI/UX modernes
- Questions adaptées aux niveaux débutant à intermédiaire
- Merci à la communauté open source

---

⭐ **N'oubliez pas de mettre une étoile si ce projet vous a été utile !**

🐛 **Trouvé un bug ?** Ouvrez une issue sur GitHub

💬 **Des questions ?** N'hésitez pas à me contacter