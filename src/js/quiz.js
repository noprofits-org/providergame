// FCS Provider Game - Quiz Module

export class QuizModule {
  constructor() {
    this.questions = [];
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.answers = [];
    this.startTime = null;
  }

  async loadQuestions() {
    try {
      const { quizQuestions } = await import('../data/questions.js');
      // Shuffle questions for variety
      this.questions = this.shuffleArray([...quizQuestions]).slice(0, 10);
      return this.questions;
    } catch (error) {
      console.error('Error loading quiz questions:', error);
      return [];
    }
  }

  shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }

  async startQuiz() {
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.answers = [];
    this.startTime = Date.now();
    
    await this.loadQuestions();
    this.displayQuestion();
  }

  displayQuestion() {
    const container = document.querySelector('.quiz-content');
    if (!container || this.currentQuestionIndex >= this.questions.length) {
      this.showResults();
      return;
    }

    const question = this.questions[this.currentQuestionIndex];
    const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;

    // Update progress bar
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    if (progressFill) progressFill.style.width = `${progress}%`;
    if (progressText) progressText.textContent = `${this.currentQuestionIndex + 1} / ${this.questions.length} Questions`;

    container.innerHTML = `
      <div class="quiz-question">
        <h3>Question ${this.currentQuestionIndex + 1}</h3>
        <p>${question.question}</p>
        
        <ul class="quiz-options">
          ${question.options.map((option, index) => `
            <li class="quiz-option" onclick="quizModule.selectAnswer(${index})">
              ${option}
            </li>
          `).join('')}
        </ul>
      </div>

      <div class="quiz-timer">
        <div class="timer">
          <span>⏱️</span>
          <span id="timer-display">00:00</span>
        </div>
      </div>
    `;

    this.startTimer();
  }

  selectAnswer(optionIndex) {
    const question = this.questions[this.currentQuestionIndex];
    const options = document.querySelectorAll('.quiz-option');
    
    // Store answer
    this.answers.push({
      questionId: this.currentQuestionIndex,
      selectedAnswer: optionIndex,
      correct: optionIndex === question.correctAnswer
    });

    // Update score if correct
    if (optionIndex === question.correctAnswer) {
      this.score++;
    }

    // Visual feedback
    options.forEach((option, idx) => {
      option.style.pointerEvents = 'none';
      if (idx === question.correctAnswer) {
        option.classList.add('correct');
      } else if (idx === optionIndex && idx !== question.correctAnswer) {
        option.classList.add('incorrect');
      }
    });

    // Show explanation
    this.showExplanation(question.explanation);

    // Move to next question after delay
    setTimeout(() => {
      this.currentQuestionIndex++;
      this.displayQuestion();
    }, 3000);
  }

  showExplanation(explanation) {
    const questionDiv = document.querySelector('.quiz-question');
    if (questionDiv && explanation) {
      const explanationDiv = document.createElement('div');
      explanationDiv.className = 'feedback info';
      explanationDiv.innerHTML = `
        <span>💡</span>
        <p>${explanation}</p>
      `;
      questionDiv.appendChild(explanationDiv);
    }
  }

  startTimer() {
    const timerDisplay = document.getElementById('timer-display');
    if (!timerDisplay) return;

    const updateTimer = () => {
      const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
      const minutes = Math.floor(elapsed / 60);
      const seconds = elapsed % 60;
      timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    // Update immediately and then every second
    updateTimer();
    this.timerInterval = setInterval(updateTimer, 1000);
  }

  showResults() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }

    const container = document.getElementById('quizModule');
    if (!container) return;

    const percentage = Math.round((this.score / this.questions.length) * 100);
    const timeTaken = Math.floor((Date.now() - this.startTime) / 1000);
    const minutes = Math.floor(timeTaken / 60);
    const seconds = timeTaken % 60;

    container.innerHTML = `
      <div class="quiz-results">
        <h2>Quiz Complete!</h2>
        
        <div class="results-summary">
          <div class="result-card">
            <div class="score-display">
              <span class="score-value">${percentage}%</span>
              <span class="score-label">Score</span>
            </div>
          </div>
          
          <div class="result-details">
            <p>You got <strong>${this.score}</strong> out of <strong>${this.questions.length}</strong> questions correct!</p>
            <p>Time taken: ${minutes}:${seconds.toString().padStart(2, '0')}</p>
          </div>
        </div>

        <div class="results-breakdown">
          <h3>Review Your Answers</h3>
          ${this.questions.map((question, idx) => {
            const answer = this.answers[idx];
            const isCorrect = answer && answer.correct;
            return `
              <div class="result-item ${isCorrect ? 'correct' : 'incorrect'}">
                <div class="result-header">
                  <span>${isCorrect ? '✓' : '✗'} Question ${idx + 1}</span>
                </div>
                <p class="result-question">${question.question}</p>
                <p class="result-answer">
                  Your answer: ${question.options[answer?.selectedAnswer] || 'Not answered'}
                </p>
                ${!isCorrect ? `
                  <p class="correct-answer">
                    Correct answer: ${question.options[question.correctAnswer]}
                  </p>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div class="results-actions">
          <button class="btn btn-secondary" onclick="navigateToModule('home')">
            Back to Home
          </button>
          <button class="btn btn-primary" onclick="quizModule.startQuiz()">
            Retake Quiz
          </button>
        </div>
      </div>
    `;

    // Save results if user is logged in
    this.saveQuizResults(percentage, timeTaken);
  }

  async saveQuizResults(percentage, timeTaken) {
    // This will be implemented with Firebase
    console.log('Saving quiz results:', { percentage, timeTaken, score: this.score });
  }
}

// Create global instance
window.quizModule = new QuizModule();

// Make function available globally
window.startQuiz = () => window.quizModule.startQuiz();