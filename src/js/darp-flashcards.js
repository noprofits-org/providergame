// FCS Provider Game - DARP Flashcards Module

import { getAllFlashcards, getFlashcardsByCategory, getFlashcardsByType } from '../data/darp-flashcards.js';

export class DarpFlashcardsModule {
  constructor() {
    this.flashcards = [];
    this.currentIndex = 0;
    this.isFlipped = false;
    this.stats = {
      viewed: 0,
      understood: 0,
      needsReview: 0,
      totalCards: 0
    };
    this.reviewList = [];
    this.shuffled = false;
  }

  async init() {
    this.flashcards = getAllFlashcards();
    this.stats.totalCards = this.flashcards.length;
    
    // Debug check
    if (this.flashcards.length === 0) {
      console.error('No flashcards loaded!');
      return;
    }
    
    console.log('Loaded flashcards:', this.flashcards.length);
    console.log('First card:', this.flashcards[0]);
    
    this.renderModule();
    this.attachEventListeners();
  }

  renderModule() {
    const container = document.getElementById('flashcardsModule');
    if (!container) {
      console.error('flashcardsModule container not found!');
      return;
    }
    
    console.log('=== FLASHCARD RENDER DEBUG ===');
    console.log('Current card index:', this.currentIndex);
    console.log('Total cards:', this.flashcards.length);
    const currentCard = this.getCurrentCard();
    console.log('Current card data:', currentCard);
    console.log('Front content:', currentCard.front);
    console.log('Back content:', currentCard.back);
    console.log('Key points:', currentCard.keyPoints);
    console.log('==============================');

    container.innerHTML = `
      <div class="flashcards-container">
        <div class="flashcards-header">
          <h2>DARP Documentation Flashcards</h2>
          <div class="flashcards-controls">
            <select id="categoryFilter" class="filter-select">
              <option value="all">All Categories</option>
              <option value="DARP Basics">DARP Basics</option>
              <option value="Requirements">Requirements</option>
              <option value="Housing H0043">Housing H0043</option>
              <option value="Employment H2023">Employment Services</option>
              <option value="Compare Examples">Compare Examples</option>
              <option value="Common Mistakes">Common Mistakes</option>
              <option value="Best Practices">Best Practices</option>
            </select>
            <button class="btn btn-secondary" id="shuffleBtn">
              <span class="icon">🔀</span> Shuffle
            </button>
            <button class="btn btn-secondary" id="reviewBtn" style="display: none;">
              Review Marked Cards (<span id="reviewCount">0</span>)
            </button>
          </div>
        </div>

        <div class="flashcards-stats">
          <div class="stat-item">
            <span class="stat-value">${this.currentIndex + 1}</span>
            <span class="stat-label">of ${this.stats.totalCards}</span>
          </div>
          <div class="stat-item">
            <span class="stat-value" id="viewedCount">${this.stats.viewed}</span>
            <span class="stat-label">Viewed</span>
          </div>
          <div class="stat-item success">
            <span class="stat-value" id="understoodCount">${this.stats.understood}</span>
            <span class="stat-label">Understood</span>
          </div>
          <div class="stat-item warning">
            <span class="stat-value" id="reviewCount">${this.stats.needsReview}</span>
            <span class="stat-label">Need Review</span>
          </div>
        </div>

        <div class="flashcard-stage">
          <div class="flashcard" id="flashcard">
            <div class="flashcard-inner">
              <div class="flashcard-front">
                <div class="card-category">${this.getCurrentCard().category}</div>
                <div class="card-content">
                  ${this.formatCardContent(this.getCurrentCard().front)}
                </div>
                <div class="flip-hint">Click to flip</div>
              </div>
              <div class="flashcard-back">
                <div class="card-category">${this.getCurrentCard().category}</div>
                <div class="card-content">
                  ${this.formatCardContent(this.getCurrentCard().back)}
                </div>
                ${this.renderKeyPoints(this.getCurrentCard().keyPoints)}
                ${this.renderFullExample(this.getCurrentCard().fullExample)}
                <div class="flip-hint">Click to flip back</div>
              </div>
            </div>
          </div>
        </div>

        <div class="flashcard-actions">
          <button class="btn btn-secondary" id="prevBtn" ${this.currentIndex === 0 ? 'disabled' : ''}>
            ← Previous
          </button>
          
          <div class="understanding-buttons" id="understandingBtns" style="display: none;">
            <button class="btn btn-success" id="understoodBtn">
              ✓ Got it!
            </button>
            <button class="btn btn-warning" id="reviewBtn">
              🔄 Need Review
            </button>
          </div>

          <button class="btn btn-primary" id="nextBtn" ${this.currentIndex === this.flashcards.length - 1 ? 'disabled' : ''}>
            Next →
          </button>
        </div>

        <div class="progress-bar">
          <div class="progress-fill" style="width: ${((this.currentIndex + 1) / this.stats.totalCards) * 100}%"></div>
        </div>
      </div>
    `;
  }

  getCurrentCard() {
    if (!this.flashcards || this.flashcards.length === 0) {
      // Return a default card if no flashcards are loaded
      return {
        category: 'Loading...',
        front: 'Loading flashcards...',
        back: 'Please wait while flashcards load.',
        keyPoints: [],
        fullExample: null
      };
    }
    const card = this.flashcards[this.currentIndex] || this.flashcards[0];
    // Normalize card data to handle both question/answer and front/back formats
    return this.normalizeCardData(card);
  }

  normalizeCardData(card) {
    return {
      category: card.category || 'General',
      front: card.front || card.question || 'No front content',
      back: card.back || card.answer || 'No back content',
      keyPoints: card.keyPoints || [],
      fullExample: card.fullExample || null,
      // Preserve other properties
      viewed: card.viewed,
      marked: card.marked
    };
  }

  formatCardContent(content) {
    console.log('formatCardContent called with:', content);
    
    if (!content) {
      console.warn('No content provided to formatCardContent');
      return '<p>No content available</p>';
    }
    
    // Convert line breaks to HTML and style special sections
    const formatted = content
      .split('\n')
      .map(line => {
        if (line.startsWith('BAD:')) {
          return `<div class="example-bad">${line}</div>`;
        } else if (line.startsWith('GOOD:')) {
          return `<div class="example-good">${line}</div>`;
        } else if (line.includes(':') && line.indexOf(':') < 30) {
          const [label, ...rest] = line.split(':');
          return `<div class="labeled-content"><strong>${label}:</strong>${rest.join(':')}</div>`;
        }
        return `<p>${line}</p>`;
      })
      .join('');
    
    console.log('Formatted content:', formatted);
    return formatted;
  }

  renderKeyPoints(keyPoints) {
    if (!keyPoints || keyPoints.length === 0) return '';
    
    return `
      <div class="key-points">
        <h4>Key Points:</h4>
        <ul>
          ${keyPoints.map(point => `<li>${point}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  renderFullExample(example) {
    if (!example) return '';
    
    return `
      <div class="full-example">
        <h4>Full Example:</h4>
        <div class="darp-note-mini">
          ${Object.entries(example).map(([key, value]) => `
            <div class="darp-section-mini">
              <strong>${key.charAt(0).toUpperCase() + key.slice(1)}:</strong>
              <p>${value}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  attachEventListeners() {
    // Flashcard flip
    const flashcard = document.getElementById('flashcard');
    flashcard?.addEventListener('click', () => this.flipCard());

    // Navigation buttons
    document.getElementById('prevBtn')?.addEventListener('click', () => this.previousCard());
    document.getElementById('nextBtn')?.addEventListener('click', () => this.nextCard());

    // Understanding buttons
    document.getElementById('understoodBtn')?.addEventListener('click', () => this.markUnderstood());
    document.getElementById('reviewBtn')?.addEventListener('click', () => this.markForReview());

    // Filter and controls
    document.getElementById('categoryFilter')?.addEventListener('change', (e) => this.filterByCategory(e.target.value));
    document.getElementById('shuffleBtn')?.addEventListener('click', () => this.shuffleCards());

    // Keyboard navigation
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));

    // Touch gestures for mobile
    this.setupTouchGestures();
  }

  flipCard() {
    console.log('=== FLIP CARD DEBUG ===');
    const flashcard = document.getElementById('flashcard');
    if (!flashcard) {
      console.error('Flashcard element not found!');
      return;
    }

    this.isFlipped = !this.isFlipped;
    flashcard.classList.toggle('flipped');
    
    console.log('Card flipped. isFlipped:', this.isFlipped);
    console.log('Flashcard classes:', flashcard.className);
    
    // Check what's actually in the DOM
    const frontContent = document.querySelector('.flashcard-front .card-content');
    const backContent = document.querySelector('.flashcard-back .card-content');
    console.log('Front content HTML:', frontContent?.innerHTML);
    console.log('Back content HTML:', backContent?.innerHTML);

    if (this.isFlipped && !this.getCurrentCard().viewed) {
      this.getCurrentCard().viewed = true;
      this.stats.viewed++;
      this.updateStats();
      
      // Show understanding buttons
      document.getElementById('understandingBtns').style.display = 'flex';
    }
    console.log('======================');
  }

  previousCard() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.isFlipped = false;
      this.updateCard();
    }
  }

  nextCard() {
    if (this.currentIndex < this.flashcards.length - 1) {
      this.currentIndex++;
      this.isFlipped = false;
      this.updateCard();
    }
  }

  markUnderstood() {
    if (!this.getCurrentCard().marked) {
      this.getCurrentCard().marked = 'understood';
      this.stats.understood++;
      this.updateStats();
    }
    this.nextCard();
  }

  markForReview() {
    if (!this.getCurrentCard().marked) {
      this.getCurrentCard().marked = 'review';
      this.stats.needsReview++;
      this.reviewList.push(this.currentIndex);
      this.updateStats();
    }
    this.nextCard();
  }

  updateCard() {
    console.log('=== UPDATE CARD DEBUG ===');
    const card = this.getCurrentCard(); // This now returns normalized data
    const flashcard = document.getElementById('flashcard');
    
    console.log('Updating to card:', card);
    console.log('Card front:', card.front);
    console.log('Card back:', card.back);
    
    // Remove flipped class
    flashcard?.classList.remove('flipped');
    this.isFlipped = false;
    
    // Update content after animation
    setTimeout(() => {
      // Update front
      const frontCategory = document.querySelector('.flashcard-front .card-category');
      const frontContent = document.querySelector('.flashcard-front .card-content');
      
      if (frontCategory) frontCategory.textContent = card.category;
      if (frontContent) frontContent.innerHTML = this.formatCardContent(card.front);
      
      // Update back - DO NOT replace entire innerHTML, update each part
      const backCategory = document.querySelector('.flashcard-back .card-category');
      const backContent = document.querySelector('.flashcard-back .card-content');
      
      if (backCategory) backCategory.textContent = card.category;
      if (backContent) backContent.innerHTML = this.formatCardContent(card.back);
      
      // Update key points and examples if they exist
      let keyPointsEl = document.querySelector('.flashcard-back .key-points');
      let fullExampleEl = document.querySelector('.flashcard-back .full-example');
      
      // Remove old key points/examples if they exist
      if (keyPointsEl) keyPointsEl.remove();
      if (fullExampleEl) fullExampleEl.remove();
      
      // Add new ones if needed
      const keyPointsHtml = this.renderKeyPoints(card.keyPoints);
      const fullExampleHtml = this.renderFullExample(card.fullExample);
      
      if (keyPointsHtml || fullExampleHtml) {
        const flipHint = document.querySelector('.flashcard-back .flip-hint');
        if (flipHint) {
          if (keyPointsHtml) {
            flipHint.insertAdjacentHTML('beforebegin', keyPointsHtml);
          }
          if (fullExampleHtml) {
            flipHint.insertAdjacentHTML('beforebegin', fullExampleHtml);
          }
        }
      }
      
      console.log('Card updated successfully');
    }, 300);

    // Update navigation buttons
    document.getElementById('prevBtn').disabled = this.currentIndex === 0;
    document.getElementById('nextBtn').disabled = this.currentIndex === this.flashcards.length - 1;
    
    // Update progress
    document.querySelector('.progress-fill').style.width = `${((this.currentIndex + 1) / this.stats.totalCards) * 100}%`;
    document.querySelector('.stat-value').textContent = this.currentIndex + 1;
    
    // Hide understanding buttons for new card
    document.getElementById('understandingBtns').style.display = 'none';
  }

  updateStats() {
    document.getElementById('viewedCount').textContent = this.stats.viewed;
    document.getElementById('understoodCount').textContent = this.stats.understood;
    document.getElementById('reviewCount').textContent = this.stats.needsReview;
  }

  filterByCategory(category) {
    if (category === 'all') {
      this.flashcards = getAllFlashcards();
    } else {
      this.flashcards = getFlashcardsByCategory(category);
    }
    
    this.currentIndex = 0;
    this.stats.totalCards = this.flashcards.length;
    this.resetStats();
    this.updateCard();
  }

  shuffleCards() {
    // Fisher-Yates shuffle
    const array = [...this.flashcards];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    
    this.flashcards = array;
    this.currentIndex = 0;
    this.shuffled = true;
    this.updateCard();
    
    // Visual feedback
    const btn = document.getElementById('shuffleBtn');
    btn.textContent = '✓ Shuffled!';
    setTimeout(() => {
      btn.innerHTML = '<span class="icon">🔀</span> Shuffle';
    }, 2000);
  }

  resetStats() {
    this.stats = {
      viewed: 0,
      understood: 0,
      needsReview: 0,
      totalCards: this.flashcards.length
    };
    this.reviewList = [];
    
    // Reset card states
    this.flashcards.forEach(card => {
      card.viewed = false;
      card.marked = null;
    });
    
    this.updateStats();
  }

  handleKeyboard(e) {
    switch (e.key) {
      case 'ArrowLeft':
        this.previousCard();
        break;
      case 'ArrowRight':
        this.nextCard();
        break;
      case ' ':
      case 'Enter':
        e.preventDefault();
        this.flipCard();
        break;
      case '1':
        if (this.isFlipped) this.markUnderstood();
        break;
      case '2':
        if (this.isFlipped) this.markForReview();
        break;
    }
  }

  setupTouchGestures() {
    const flashcard = document.getElementById('flashcard');
    if (!flashcard) return;

    let touchStartX = 0;
    let touchEndX = 0;

    flashcard.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    flashcard.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      this.handleSwipe();
    }, { passive: true });

    const handleSwipe = () => {
      const swipeThreshold = 50;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
          // Swiped left
          this.nextCard();
        } else {
          // Swiped right
          this.previousCard();
        }
      }
    };

    this.handleSwipe = handleSwipe;
  }
}

// Create and export instance
export const darpFlashcardsModule = new DarpFlashcardsModule();