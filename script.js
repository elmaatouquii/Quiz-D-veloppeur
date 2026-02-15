// Questions du quiz
const quizData = [
    {
        question: "Quel langage est principalement utilisé pour le développement web côté client ?",
        answers: [
            "Python",
            "JavaScript",
            "Java",
            "C++"
        ],
        correct: 1
    },
    {
        question: "Que signifie CSS ?",
        answers: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        correct: 1
    },
    {
        question: "Quelle méthode permet d'ajouter un élément à la fin d'un tableau en JavaScript ?",
        answers: [
            "push()",
            "pop()",
            "shift()",
            "unshift()"
        ],
        correct: 0
    },
    {
        question: "Quel est le port par défaut pour HTTP ?",
        answers: [
            "21",
            "443",
            "80",
            "8080"
        ],
        correct: 2
    },
    {
        question: "Que signifie API ?",
        answers: [
            "Application Programming Interface",
            "Advanced Programming Integration",
            "Automated Process Integration",
            "Application Process Interface"
        ],
        correct: 0
    },
    {
        question: "Quel symbole est utilisé pour les commentaires sur une seule ligne en JavaScript ?",
        answers: [
            "/* */",
            "//",
            "#",
            "<!--  -->"
        ],
        correct: 1
    },
    {
        question: "Quelle balise HTML est utilisée pour définir un lien hypertexte ?",
        answers: [
            "<link>",
            "<href>",
            "<a>",
            "<url>"
        ],
        correct: 2
    },
    {
        question: "Quel protocole est utilisé pour des connexions web sécurisées ?",
        answers: [
            "FTP",
            "HTTP",
            "HTTPS",
            "SSH"
        ],
        correct: 2
    },
    {
        question: "Que fait la méthode 'querySelector()' en JavaScript ?",
        answers: [
            "Sélectionne tous les éléments",
            "Sélectionne le premier élément correspondant au sélecteur CSS",
            "Crée un nouvel élément",
            "Supprime un élément"
        ],
        correct: 1
    },
    {
        question: "Quel système de gestion de versions est le plus populaire ?",
        answers: [
            "SVN",
            "Mercurial",
            "Git",
            "CVS"
        ],
        correct: 2
    },
    {
        question: "Quelle est la signification de SQL ?",
        answers: [
            "Structured Query Language",
            "Simple Question Language",
            "Standard Query Logic",
            "System Query Language"
        ],
        correct: 0
    },
    {
        question: "Quel mot-clé JavaScript permet de déclarer une variable à portée de bloc ?",
        answers: [
            "var",
            "let",
            "const",
            "block"
        ],
        correct: 1
    },
    {
        question: "Quelle méthode HTTP est utilisée pour envoyer des données à un serveur ?",
        answers: [
            "GET",
            "POST",
            "DELETE",
            "PUT"
        ],
        correct: 1
    },
    {
        question: "Que signifie JSON ?",
        answers: [
            "JavaScript Object Notation",
            "Java Standard Object Network",
            "JavaScript Oriented Notation",
            "Just Simple Object Notation"
        ],
        correct: 0
    },
    {
        question: "Quelle propriété CSS permet de modifier la taille du texte ?",
        answers: [
            "text-size",
            "font-size",
            "text-style",
            "font-style"
        ],
        correct: 1
    },
    {
        question: "Quel est le résultat de '2' + 2 en JavaScript ?",
        answers: [
            "4",
            "22",
            "undefined",
            "NaN"
        ],
        correct: 1
    },
    {
        question: "Quelle commande Git permet de télécharger les modifications du dépôt distant ?",
        answers: [
            "git push",
            "git pull",
            "git fetch",
            "git clone"
        ],
        correct: 1
    },
    {
        question: "Quel attribut HTML rend un champ de formulaire obligatoire ?",
        answers: [
            "mandatory",
            "required",
            "needed",
            "important"
        ],
        correct: 1
    },
    {
        question: "Quelle est la complexité temporelle d'une recherche dans un tableau non trié ?",
        answers: [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(n²)"
        ],
        correct: 2
    },
    {
        question: "Quel framework JavaScript est maintenu par Facebook ?",
        answers: [
            "Vue.js",
            "Angular",
            "React",
            "Svelte"
        ],
        correct: 2
    }
];

// Variables globales
let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let timer;
let timeLeft = 30;

// Éléments DOM
const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const questionCount = document.getElementById('question-count');
const timerElement = document.getElementById('timer');
const progressFill = document.getElementById('progress');
const feedback = document.getElementById('feedback');
const feedbackText = document.getElementById('feedback-text');
const finalScoreElement = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');
const correctAnswersElement = document.getElementById('correct-answers');
const wrongAnswersElement = document.getElementById('wrong-answers');
const accuracyElement = document.getElementById('accuracy');
const bestScoreDisplay = document.getElementById('best-score-display');

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    displayBestScore();
    startBtn.addEventListener('click', startQuiz);
    restartBtn.addEventListener('click', resetQuiz);
});

// Afficher le meilleur score
function displayBestScore() {
    const bestScore = localStorage.getItem('bestScore');
    if (bestScore) {
        bestScoreDisplay.textContent = `🏆 Meilleur score : ${bestScore}/20`;
        bestScoreDisplay.style.display = 'block';
    }
}

// Démarrer le quiz
function startQuiz() {
    hideScreen(homeScreen);
    showScreen(quizScreen);
    loadQuestion();
}

// Charger une question
function loadQuestion() {
    if (currentQuestion >= quizData.length) {
        showResults();
        return;
    }

    // Réinitialiser le timer
    clearInterval(timer);
    timeLeft = 30;
    updateTimer();
    startTimer();

    // Masquer le feedback
    feedback.classList.add('hidden');

    // Mettre à jour la progression
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    progressFill.style.width = `${progress}%`;
    questionCount.textContent = `Question ${currentQuestion + 1}/${quizData.length}`;

    // Afficher la question
    const question = quizData[currentQuestion];
    questionText.textContent = question.question;

    // Créer les boutons de réponse
    answersContainer.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    
    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.classList.add('answer-btn');
        button.innerHTML = `
            <span class="answer-letter">${letters[index]}</span>
            <span class="answer-text">${answer}</span>
        `;
        button.addEventListener('click', () => selectAnswer(index));
        answersContainer.appendChild(button);
    });
}

// Timer
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        updateTimer();

        if (timeLeft <= 10) {
            timerElement.classList.add('warning');
        }

        if (timeLeft <= 0) {
            clearInterval(timer);
            selectAnswer(-1); // Temps écoulé = mauvaise réponse
        }
    }, 1000);
}

function updateTimer() {
    timerElement.textContent = `⏱️ ${timeLeft}s`;
}

// Sélectionner une réponse
function selectAnswer(selectedIndex) {
    clearInterval(timer);
    
    const question = quizData[currentQuestion];
    const correctIndex = question.correct;
    const buttons = document.querySelectorAll('.answer-btn');

    // Désactiver tous les boutons
    buttons.forEach(btn => btn.classList.add('disabled'));

    // Vérifier la réponse
    if (selectedIndex === correctIndex) {
        score++;
        correctAnswers++;
        buttons[selectedIndex].classList.add('correct');
        showFeedback('Correct ! 🎉', 'correct');
    } else {
        wrongAnswers++;
        if (selectedIndex >= 0) {
            buttons[selectedIndex].classList.add('wrong');
        }
        buttons[correctIndex].classList.add('correct');
        showFeedback(selectedIndex === -1 ? 'Temps écoulé ! ⏰' : 'Incorrect ! ❌', 'wrong');
    }

    // Passer à la question suivante après 2 secondes
    setTimeout(() => {
        currentQuestion++;
        timerElement.classList.remove('warning');
        loadQuestion();
    }, 2000);
}

// Afficher le feedback
function showFeedback(message, type) {
    feedbackText.textContent = message;
    feedback.className = `feedback ${type}`;
    feedback.classList.remove('hidden');
}

// Afficher les résultats
function showResults() {
    hideScreen(quizScreen);
    showScreen(resultsScreen);

    // Calculer les statistiques
    const accuracy = Math.round((correctAnswers / quizData.length) * 100);
    
    // Afficher les résultats
    finalScoreElement.textContent = score;
    correctAnswersElement.textContent = correctAnswers;
    wrongAnswersElement.textContent = wrongAnswers;
    accuracyElement.textContent = `${accuracy}%`;

    // Message personnalisé selon le score
    let message = '';
    if (score === quizData.length) {
        message = '🏆 Parfait ! Vous êtes un expert !';
    } else if (score >= quizData.length * 0.8) {
        message = '🌟 Excellent travail ! Très bien joué !';
    } else if (score >= quizData.length * 0.6) {
        message = '👍 Bon travail ! Continuez ainsi !';
    } else if (score >= quizData.length * 0.4) {
        message = '💪 Pas mal ! Vous pouvez vous améliorer !';
    } else {
        message = '📚 Continuez à apprendre ! Vous progresserez !';
    }
    resultMessage.textContent = message;

    saveBestScore(score);
}


function saveBestScore(currentScore) {
    const bestScore = localStorage.getItem('bestScore');
    if (!bestScore || currentScore > parseInt(bestScore)) {
        localStorage.setItem('bestScore', currentScore);
    }
}


function resetQuiz() {
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    timeLeft = 30;
    clearInterval(timer);
    
    hideScreen(resultsScreen);
    showScreen(homeScreen);
    displayBestScore();
}


function showScreen(screen) {
    screen.classList.add('active');
}

function hideScreen(screen) {
    screen.classList.remove('active');
}