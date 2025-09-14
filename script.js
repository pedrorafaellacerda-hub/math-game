class MathGame {
    constructor() {
        this.currentQuestion = 0;
        this.totalQuestions = 10;
        this.player1Score = 0;
        this.player2Score = 0;
        this.gameActive = false;
        this.questionAnswered = false;
        this.questions = [];
        this.player1Answered = false;
        this.player2Answered = false;
        this.player1Answer = '';
        this.player2Answer = '';
        
        this.initializeElements();
        this.generateQuestions();
        this.setupEventListeners();
    }

    initializeElements() {
        this.startBtn = document.getElementById('start-game');
        this.nextBtn = document.getElementById('next-question');
        this.restartBtn = document.getElementById('restart-game');
        this.questionText = document.getElementById('question-text');
        this.answerOptions = document.getElementById('answer-options');
        this.currentQuestionSpan = document.getElementById('current-question');
        this.player1ScoreSpan = document.querySelector('#player1-score .score');
        this.player2ScoreSpan = document.querySelector('#player2-score .score');
        this.resultDisplay = document.getElementById('result-display');
        this.player1Input = document.getElementById('player1-input');
        this.player2Input = document.getElementById('player2-input');
        this.player1Submit = document.getElementById('player1-submit');
        this.player2Submit = document.getElementById('player2-submit');
        this.player1Area = document.getElementById('player1-area');
        this.player2Area = document.getElementById('player2-area');
    }

    generateQuestions() {
        this.questions = [
            {
                question: "1/2 + 1/4 = ?",
                options: ["2/6", "3/4", "1/6", "2/4"],
                correct: "3/4",
                explanation: "1/2 = 2/4, então 2/4 + 1/4 = 3/4"
            },
            {
                question: "3/4 - 1/4 = ?",
                options: ["2/4", "1/2", "4/8", "2/0"],
                correct: "1/2",
                explanation: "3/4 - 1/4 = 2/4 = 1/2"
            },
            {
                question: "1/3 + 1/6 = ?",
                options: ["2/9", "1/2", "2/6", "1/9"],
                correct: "1/2",
                explanation: "1/3 = 2/6, então 2/6 + 1/6 = 3/6 = 1/2"
            },
            {
                question: "2/5 + 1/5 = ?",
                options: ["3/10", "3/5", "1/5", "2/5"],
                correct: "3/5",
                explanation: "2/5 + 1/5 = 3/5"
            },
            {
                question: "4/6 - 2/6 = ?",
                options: ["2/12", "1/3", "2/6", "6/6"],
                correct: "1/3",
                explanation: "4/6 - 2/6 = 2/6 = 1/3"
            },
            {
                question: "1/2 × 1/3 = ?",
                options: ["1/6", "2/5", "1/5", "2/6"],
                correct: "1/6",
                explanation: "1/2 × 1/3 = (1×1)/(2×3) = 1/6"
            },
            {
                question: "2/3 ÷ 1/3 = ?",
                options: ["2/9", "2", "1/3", "3/6"],
                correct: "2",
                explanation: "2/3 ÷ 1/3 = 2/3 × 3/1 = 6/3 = 2"
            },
            {
                question: "3/8 + 1/8 = ?",
                options: ["4/16", "1/2", "4/8", "2/8"],
                correct: "1/2",
                explanation: "3/8 + 1/8 = 4/8 = 1/2"
            },
            {
                question: "5/6 - 1/6 = ?",
                options: ["4/12", "2/3", "4/6", "6/6"],
                correct: "2/3",
                explanation: "5/6 - 1/6 = 4/6 = 2/3"
            },
            {
                question: "1/4 + 3/8 = ?",
                options: ["4/12", "5/8", "1/2", "4/8"],
                correct: "5/8",
                explanation: "1/4 = 2/8, então 2/8 + 3/8 = 5/8"
            }
        ];
    }

    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.startGame());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.restartBtn.addEventListener('click', () => this.restartGame());
        
        this.player1Submit.addEventListener('click', () => this.submitAnswer(1));
        this.player2Submit.addEventListener('click', () => this.submitAnswer(2));
        
        this.player1Input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.submitAnswer(1);
        });
        
        this.player2Input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.submitAnswer(2);
        });
    }

    startGame() {
        this.gameActive = true;
        this.currentQuestion = 0;
        this.player1Score = 0;
        this.player2Score = 0;
        this.questionAnswered = false;
        this.player1Answered = false;
        this.player2Answered = false;
        this.player1Answer = '';
        this.player2Answer = '';
        
        this.updateScore();
        this.startBtn.style.display = 'none';
        this.nextBtn.style.display = 'none';
        this.restartBtn.style.display = 'none';
        this.resultDisplay.innerHTML = '';
        
        this.showQuestion();
    }

    showQuestion() {
        if (this.currentQuestion >= this.totalQuestions) {
            this.endGame();
            return;
        }

        this.questionAnswered = false;
        this.player1Answered = false;
        this.player2Answered = false;
        this.player1Answer = '';
        this.player2Answer = '';
        
        const question = this.questions[this.currentQuestion];
        
        this.questionText.innerHTML = `
            <div class="question-animation">
                <span class="fraction-display">${question.question}</span>
            </div>
        `;
        
        this.currentQuestionSpan.textContent = this.currentQuestion + 1;
        
        // Habilitar inputs
        this.player1Input.disabled = false;
        this.player2Input.disabled = false;
        this.player1Submit.disabled = false;
        this.player2Submit.disabled = false;
        
        // Limpar inputs
        this.player1Input.value = '';
        this.player2Input.value = '';
        
        // Focar no primeiro input
        this.player1Input.focus();
        
        // Adicionar animação de destaque
        this.addQuestionAnimation();
    }

    addQuestionAnimation() {
        this.questionText.classList.add('question-pulse');
        setTimeout(() => {
            this.questionText.classList.remove('question-pulse');
        }, 1000);
    }

    submitAnswer(player) {
        if (!this.gameActive || this.questionAnswered) return;
        
        const input = player === 1 ? this.player1Input : this.player2Input;
        const answer = input.value.trim();
        const question = this.questions[this.currentQuestion];
        
        if (!answer) return;
        
        // Marcar que o jogador respondeu
        if (player === 1) {
            this.player1Answered = true;
            this.player1Answer = answer;
        } else {
            this.player2Answered = true;
            this.player2Answer = answer;
        }
        
        // Desabilitar input do jogador que respondeu
        input.disabled = true;
        (player === 1 ? this.player1Submit : this.player2Submit).disabled = true;
        
        const isCorrect = answer === question.correct;
        
        if (isCorrect) {
            // Se acertou, mostrar fogos de artifício e passar para próxima questão
            this.showFireworks();
            if (player === 1) {
                this.player1Score++;
                this.highlightPlayer(1, 'correct');
            } else {
                this.player2Score++;
                this.highlightPlayer(2, 'correct');
            }
            this.updateScore();
            this.showResult(question, answer, isCorrect, player);
            
            // Desabilitar todos os inputs
            this.player1Input.disabled = true;
            this.player2Input.disabled = true;
            this.player1Submit.disabled = true;
            this.player2Submit.disabled = true;
            
            // Passar para próxima questão após 2 segundos
            setTimeout(() => {
                this.nextQuestion();
            }, 2000);
        } else {
            // Se errou, destacar como incorreto
            this.highlightPlayer(player, 'incorrect');
            
            // Verificar se ambos responderam
            if (this.player1Answered && this.player2Answered) {
                // Ambos responderam, verificar se ambos erraram
                const player1Correct = this.player1Answer === question.correct;
                const player2Correct = this.player2Answer === question.correct;
                
                if (!player1Correct && !player2Correct) {
                    // Ambos erraram, mostrar resposta por 3 segundos
                    this.showBothWrongResult(question);
                    setTimeout(() => {
                        this.nextQuestion();
                    }, 3000);
                } else {
                    // Um acertou, outro errou - o que acertou já foi processado acima
                    this.showResult(question, this.player1Correct ? this.player1Answer : this.player2Answer, true, this.player1Correct ? 1 : 2);
                    setTimeout(() => {
                        this.nextQuestion();
                    }, 2000);
                }
                
                // Desabilitar todos os inputs
                this.player1Input.disabled = true;
                this.player2Input.disabled = true;
                this.player1Submit.disabled = true;
                this.player2Submit.disabled = true;
            }
        }
    }

    highlightPlayer(player, type) {
        const playerArea = player === 1 ? this.player1Area : this.player2Area;
        playerArea.classList.add(type === 'correct' ? 'correct-answer' : 'incorrect-answer');
        
        setTimeout(() => {
            playerArea.classList.remove('correct-answer', 'incorrect-answer');
        }, 2000);
    }

    showResult(question, answer, isCorrect, player) {
        const resultClass = isCorrect ? 'correct-result' : 'incorrect-result';
        const playerName = player === 1 ? 'Jogador 1' : 'Jogador 2';
        
        this.resultDisplay.innerHTML = `
            <div class="result-message ${resultClass}">
                <h3>${isCorrect ? '🎉 Correto!' : '❌ Incorreto!'}</h3>
                <p><strong>${playerName}</strong> respondeu: <strong>${answer}</strong></p>
                <p>Resposta correta: <strong>${question.correct}</strong></p>
                <p class="explanation">${question.explanation}</p>
            </div>
        `;
        
        this.resultDisplay.classList.add('show');
    }

    showBothWrongResult(question) {
        this.resultDisplay.innerHTML = `
            <div class="result-message incorrect-result">
                <h3>❌ Ambos erraram!</h3>
                <p>Jogador 1 respondeu: <strong>${this.player1Answer}</strong></p>
                <p>Jogador 2 respondeu: <strong>${this.player2Answer}</strong></p>
                <p>Resposta correta: <strong>${question.correct}</strong></p>
                <p class="explanation">${question.explanation}</p>
            </div>
        `;
        
        this.resultDisplay.classList.add('show');
    }

    showFireworks() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
        const fireworksContainer = document.createElement('div');
        fireworksContainer.className = 'fireworks';
        document.body.appendChild(fireworksContainer);

        // Criar múltiplos fogos de artifício
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const firework = document.createElement('div');
                firework.className = 'firework';
                firework.style.left = Math.random() * 100 + '%';
                firework.style.top = Math.random() * 100 + '%';
                firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                fireworksContainer.appendChild(firework);

                // Remover o fogo de artifício após a animação
                setTimeout(() => {
                    if (firework.parentNode) {
                        firework.parentNode.removeChild(firework);
                    }
                }, 1500);
            }, i * 100);
        }

        // Remover o container após todos os fogos
        setTimeout(() => {
            if (fireworksContainer.parentNode) {
                fireworksContainer.parentNode.removeChild(fireworksContainer);
            }
        }, 2000);
    }

    nextQuestion() {
        this.currentQuestion++;
        this.resultDisplay.classList.remove('show');
        this.nextBtn.style.display = 'none';
        this.questionAnswered = true;
        this.showQuestion();
    }

    updateScore() {
        this.player1ScoreSpan.textContent = this.player1Score;
        this.player2ScoreSpan.textContent = this.player2Score;
    }

    endGame() {
        this.gameActive = false;
        
        let winner = '';
        if (this.player1Score > this.player2Score) {
            winner = 'Jogador 1';
        } else if (this.player2Score > this.player1Score) {
            winner = 'Jogador 2';
        } else {
            winner = 'Empate!';
        }
        
        this.questionText.innerHTML = `
            <div class="game-over">
                <h2>🎊 Jogo Finalizado! 🎊</h2>
                <div class="final-scores">
                    <p>Jogador 1: ${this.player1Score} pontos</p>
                    <p>Jogador 2: ${this.player2Score} pontos</p>
                </div>
                <h3 class="winner">🏆 Vencedor: ${winner} 🏆</h3>
            </div>
        `;
        
        this.restartBtn.style.display = 'block';
        this.resultDisplay.innerHTML = '';
    }

    restartGame() {
        this.startGame();
    }
}

// Inicializar o jogo quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new MathGame();
});
