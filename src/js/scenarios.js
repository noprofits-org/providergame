// FCS Provider Game - Scenarios Module

import { darpComparisonScenarios, randomizeOptions, calculateScore, getHint } from '../data/darp-comparison-scenarios.js';

export class ScenariosModule {
  constructor() {
    this.currentScenario = null;
    this.scenarioHistory = [];
    this.score = 0;
    this.totalScore = 0;
    this.attemptNumber = 1;
    this.selectedOption = null;
    this.isAnswered = false;
    this.comparisonScenarios = [];
  }

  async loadScenarios() {
    try {
      // Load both original scenarios and comparison scenarios
      const { darpScenarios } = await import('../data/scenarios.js');
      this.comparisonScenarios = darpComparisonScenarios;
      return this.comparisonScenarios; // Use comparison scenarios as primary
    } catch (error) {
      console.error('Error loading scenarios:', error);
      return [];
    }
  }

  async displayScenarios() {
    const scenarios = await this.loadScenarios();
    const container = document.querySelector('.scenario-list');
    
    if (!container) return;
    
    // Group scenarios by category
    const categories = [...new Set(scenarios.map(s => s.category))];
    
    container.innerHTML = `
      <div class="scenarios-header">
        <h2>Choose the Best DARP Note</h2>
        <p>Select scenarios to practice identifying well-written documentation</p>
        <div class="score-display">
          <span class="score-label">Total Score:</span>
          <span class="score-value">${this.totalScore}</span>
        </div>
      </div>
      ${categories.map(category => `
        <div class="category-section">
          <h3>${category}</h3>
          <div class="scenarios-grid">
            ${scenarios.filter(s => s.category === category).map(scenario => `
              <div class="scenario-card">
                <h4>${scenario.scenario.title}</h4>
                <p>${scenario.scenario.situation.substring(0, 100)}...</p>
                <div class="scenario-meta">
                  <span class="difficulty ${scenario.difficulty.toLowerCase()}">${scenario.difficulty}</span>
                  <span class="points">${scenario.points} points</span>
                </div>
                <button class="btn btn-primary" onclick="startScenario('${scenario.id}')">
                  Start Scenario
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    `;
  }

  async startScenario(scenarioId) {
    const scenarios = await this.loadScenarios();
    const scenario = scenarios.find(s => s.id === scenarioId);
    
    if (!scenario) {
      console.error('Scenario not found:', scenarioId);
      return;
    }

    // Randomize options order
    this.currentScenario = randomizeOptions(scenario);
    this.attemptNumber = 1;
    this.selectedOption = null;
    this.isAnswered = false;
    
    this.displayComparisonScenario();
  }

  displayComparisonScenario() {
    const container = document.getElementById('scenariosModule');
    if (!container || !this.currentScenario) return;

    container.innerHTML = `
      <div class="comparison-scenario">
        <div class="scenario-header">
          <button class="btn btn-secondary back-btn" onclick="scenarioModule.exitScenario()">
            ← Back to Scenarios
          </button>
          <div class="scenario-info">
            <h2>${this.currentScenario.scenario.title}</h2>
            <div class="scenario-meta">
              <span class="category">${this.currentScenario.category}</span>
              <span class="difficulty ${this.currentScenario.difficulty.toLowerCase()}">
                ${this.currentScenario.difficulty}
              </span>
              <span class="points">${this.currentScenario.points} points</span>
            </div>
          </div>
        </div>

        <div class="scenario-situation">
          <h3>Situation</h3>
          <p>${this.currentScenario.scenario.situation}</p>
          <p class="context"><em>${this.currentScenario.scenario.context}</em></p>
        </div>

        <div class="comparison-prompt">
          <h3>Choose the Best DARP Note</h3>
          <p>Review the following DARP notes and select the one that best meets documentation standards.</p>
        </div>

        <div class="darp-options">
          ${this.currentScenario.darpOptions.map((option, index) => `
            <div class="darp-option ${this.selectedOption === option.id ? 'selected' : ''} 
                        ${this.isAnswered && option.id === this.currentScenario.correctAnswer ? 'correct' : ''}
                        ${this.isAnswered && this.selectedOption === option.id && option.id !== this.currentScenario.correctAnswer ? 'incorrect' : ''}" 
                 data-option="${option.id}">
              <div class="option-header">
                <span class="option-label">Option ${option.id}</span>
                ${this.isAnswered && option.id === this.currentScenario.correctAnswer ? 
                  '<span class="correct-badge">✓ Correct</span>' : ''}
                ${this.isAnswered && this.selectedOption === option.id && option.id !== this.currentScenario.correctAnswer ? 
                  '<span class="incorrect-badge">✗ Incorrect</span>' : ''}
              </div>
              <div class="darp-note-display">
                <div class="darp-section">
                  <strong>Description:</strong>
                  <p>${option.note.description}</p>
                </div>
                <div class="darp-section">
                  <strong>Assessment:</strong>
                  <p>${option.note.assessment}</p>
                </div>
                <div class="darp-section">
                  <strong>Response:</strong>
                  <p>${option.note.response}</p>
                </div>
                <div class="darp-section">
                  <strong>Plan:</strong>
                  <p>${option.note.plan}</p>
                </div>
              </div>
              ${!this.isAnswered ? `
                <button class="btn btn-primary select-btn" onclick="scenarioModule.selectDarpOption('${option.id}')">
                  Select This Option
                </button>
              ` : ''}
            </div>
          `).join('')}
        </div>

        ${this.renderFeedback()}

        <div class="scenario-actions">
          ${!this.isAnswered && this.attemptNumber > 1 ? `
            <button class="btn btn-secondary" onclick="scenarioModule.getHint()">
              💡 Get Hint
            </button>
          ` : ''}
          ${this.isAnswered ? `
            <button class="btn btn-primary" onclick="scenarioModule.nextScenario()">
              Next Scenario →
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }

  displayScenarioContent() {
    const container = document.getElementById('scenariosModule');
    if (!container || !this.currentScenario) return;

    container.innerHTML = `
      <div class="scenario-player">
        <div class="scenario-header">
          <h2>${this.currentScenario.title}</h2>
          <div class="score-display">
            <div class="score-item">
              <span class="score-value">${this.score}</span>
              <span class="score-label">Points</span>
            </div>
          </div>
        </div>

        <div class="scenario-content">
          <div class="darp-note">
            <h4>DARP Note Example</h4>
            <div class="darp-section">
              <strong>Date:</strong> ${this.currentScenario.darpNote.date}
            </div>
            <div class="darp-section">
              <strong>Action:</strong> ${this.currentScenario.darpNote.action}
            </div>
            <div class="darp-section">
              <strong>Response:</strong> ${this.currentScenario.darpNote.response}
            </div>
            <div class="darp-section">
              <strong>Plan:</strong> ${this.currentScenario.darpNote.plan}
            </div>
          </div>

          <div class="scenario-question">
            <h3>${this.currentScenario.question}</h3>
            <div class="scenario-options">
              ${this.currentScenario.options.map((option, index) => `
                <button class="quiz-option" onclick="scenarioModule.selectOption(${index})">
                  ${option.text}
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="scenario-controls">
          <button class="btn btn-secondary" onclick="scenarioModule.exitScenario()">
            Exit Scenario
          </button>
        </div>
      </div>
    `;
  }

  selectDarpOption(optionId) {
    if (this.isAnswered) return;
    
    this.selectedOption = optionId;
    
    // Update UI to show selection
    document.querySelectorAll('.darp-option').forEach(el => {
      el.classList.remove('selected');
      if (el.dataset.option === optionId) {
        el.classList.add('selected');
      }
    });
    
    // Check answer
    this.checkAnswer();
  }

  checkAnswer() {
    this.isAnswered = true;
    const isCorrect = this.selectedOption === this.currentScenario.correctAnswer;
    
    if (isCorrect) {
      const points = calculateScore(this.currentScenario, this.selectedOption, this.attemptNumber);
      this.score += points;
      this.totalScore += points;
      this.scenarioHistory.push({
        scenarioId: this.currentScenario.id,
        correct: true,
        attempts: this.attemptNumber,
        points: points
      });
    } else {
      this.attemptNumber++;
      if (this.attemptNumber <= 3) {
        this.isAnswered = false; // Allow another attempt
      } else {
        this.scenarioHistory.push({
          scenarioId: this.currentScenario.id,
          correct: false,
          attempts: this.attemptNumber,
          points: 0
        });
      }
    }
    
    this.displayComparisonScenario();
  }

  renderFeedback() {
    if (!this.isAnswered) return '';
    
    const isCorrect = this.selectedOption === this.currentScenario.correctAnswer;
    const feedback = isCorrect ? 
      this.currentScenario.feedback.correct : 
      this.currentScenario.feedback.incorrect[this.selectedOption];
    
    return `
      <div class="feedback-section ${isCorrect ? 'success' : 'error'}">
        <h3>${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</h3>
        <p>${feedback}</p>
        
        ${!isCorrect && this.attemptNumber <= 3 ? `
          <p class="try-again">You have ${3 - this.attemptNumber + 1} attempts remaining. Try again!</p>
        ` : ''}
        
        <div class="learning-points">
          <h4>Key Learning Points:</h4>
          <ul>
            ${this.currentScenario.keyLearningPoints.map(point => 
              `<li>${point}</li>`
            ).join('')}
          </ul>
        </div>
        
        <div class="manual-reference">
          <p><strong>Reference:</strong> ${this.currentScenario.manualReference}</p>
        </div>
      </div>
    `;
  }

  getHint() {
    const hint = getHint(this.currentScenario);
    alert(`Hint: ${hint}`);
  }

  selectOption(optionIndex) {
    if (!this.currentScenario) return;

    const selectedOption = this.currentScenario.options[optionIndex];
    const buttons = document.querySelectorAll('.quiz-option');
    
    // Highlight selected option
    buttons.forEach((btn, idx) => {
      if (idx === optionIndex) {
        btn.classList.add(selectedOption.correct ? 'correct' : 'incorrect');
      }
      btn.disabled = true;
    });

    // Update score
    if (selectedOption.correct) {
      this.score += this.currentScenario.points || 10;
      this.showFeedback('success', 'Correct! ' + selectedOption.feedback);
    } else {
      this.showFeedback('error', selectedOption.feedback);
    }

    // Show next button after a delay
    setTimeout(() => {
      this.showNextButton();
    }, 2000);
  }

  showFeedback(type, message) {
    const feedbackDiv = document.createElement('div');
    feedbackDiv.className = `feedback ${type}`;
    feedbackDiv.innerHTML = `
      <span>${type === 'success' ? '✓' : '✗'}</span>
      <p>${message}</p>
    `;

    const questionDiv = document.querySelector('.scenario-question');
    if (questionDiv) {
      questionDiv.appendChild(feedbackDiv);
    }
  }

  showNextButton() {
    const controlsDiv = document.querySelector('.scenario-controls');
    if (controlsDiv) {
      controlsDiv.innerHTML = `
        <button class="btn btn-secondary" onclick="scenarioModule.exitScenario()">
          Exit Scenario
        </button>
        <button class="btn btn-primary" onclick="scenarioModule.nextScenario()">
          Next Scenario
        </button>
      `;
    }
  }

  async nextScenario() {
    const scenarios = await this.loadScenarios();
    const currentIndex = scenarios.findIndex(s => s.id === this.currentScenario.id);
    
    if (currentIndex < scenarios.length - 1) {
      const nextScenario = scenarios[currentIndex + 1];
      this.startScenario(nextScenario.id);
    } else {
      this.showCompletionScreen();
    }
  }

  showCompletionScreen() {
    const container = document.getElementById('scenariosModule');
    if (!container) return;

    container.innerHTML = `
      <div class="completion-screen">
        <h2>Scenarios Completed!</h2>
        <div class="final-score">
          <span class="score-value">${this.score}</span>
          <span class="score-label">Total Points</span>
        </div>
        <p>Great job working through the DARP note scenarios!</p>
        <button class="btn btn-primary" onclick="navigateToModule('home')">
          Back to Home
        </button>
      </div>
    `;
  }

  exitScenario() {
    this.displayScenarios();
  }
}

// Create global instance
window.scenarioModule = new ScenariosModule();

// Make functions available globally
window.startScenario = (id) => window.scenarioModule.startScenario(id);