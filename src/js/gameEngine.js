// FCS Provider Game - Main Application Module

import { darpFlashcardsModule } from './darp-flashcards.js';
import { ScenariosModule } from './scenarios.js';

// Create global instances
const scenariosModule = new ScenariosModule();
window.scenarioModule = scenariosModule; // Make available globally

// Module Navigation
window.navigateToModule = function(moduleName) {
  // Hide all modules
  const modules = document.querySelectorAll('.game-module');
  modules.forEach(module => module.classList.remove('active'));
  
  // Remove active class from nav links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => link.classList.remove('active'));
  
  // Show selected module
  const selectedModule = document.getElementById(`${moduleName}Module`);
  if (selectedModule) {
    selectedModule.classList.add('active');
  }
  
  // Update nav link
  const activeLink = document.querySelector(`[data-module="${moduleName}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }
  
  // Update URL hash
  window.location.hash = moduleName;
  
  // Load module-specific content
  loadModuleContent(moduleName);
};

// Load module content
function loadModuleContent(moduleName) {
  switch(moduleName) {
    case 'flashcards':
      darpFlashcardsModule.init();
      break;
    case 'scenarios':
      scenariosModule.displayScenarios();
      break;
    case 'quiz':
      // Quiz will be loaded when started
      break;
    case 'progress':
      updateProgress();
      break;
    case 'home':
    default:
      updateHomeStats();
      break;
  }
}

// Initialize navigation
document.addEventListener('DOMContentLoaded', function() {
  // Set up nav click handlers
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const module = this.getAttribute('data-module');
      navigateToModule(module);
    });
  });
  
  // Handle initial hash
  const hash = window.location.hash.slice(1) || 'home';
  navigateToModule(hash);
  
  // Set up auth button
  const authButton = document.getElementById('authButton');
  authButton.addEventListener('click', showAuthModal);
  
  // Set up auth form
  const authForm = document.getElementById('authForm');
  authForm.addEventListener('submit', handleAuth);
  
  // Check auth state
  checkAuthState();
});

// Auth Modal Functions
window.showAuthModal = function() {
  const modal = document.getElementById('authModal');
  modal.style.display = 'block';
};

window.closeAuthModal = function() {
  const modal = document.getElementById('authModal');
  modal.style.display = 'none';
};

window.toggleAuthMode = function(e) {
  e.preventDefault();
  const authTitle = document.getElementById('authTitle');
  const nameGroup = document.getElementById('nameGroup');
  const submitButton = document.querySelector('#authForm button[type="submit"]');
  const switchLink = document.querySelector('.auth-switch a');
  
  if (authTitle.textContent === 'Sign In') {
    authTitle.textContent = 'Sign Up';
    nameGroup.style.display = 'block';
    submitButton.textContent = 'Sign Up';
    switchLink.textContent = 'Sign In';
    document.querySelector('.auth-switch').innerHTML = 'Already have an account? <a href="#" onclick="toggleAuthMode(event)">Sign In</a>';
  } else {
    authTitle.textContent = 'Sign In';
    nameGroup.style.display = 'none';
    submitButton.textContent = 'Sign In';
    document.querySelector('.auth-switch').innerHTML = 'Don\'t have an account? <a href="#" onclick="toggleAuthMode(event)">Sign Up</a>';
  }
};

// Handle authentication
async function handleAuth(e) {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const displayName = document.getElementById('displayName').value;
  const isSignUp = document.getElementById('authTitle').textContent === 'Sign Up';
  
  try {
    if (isSignUp) {
      // Sign up logic will be implemented with Firebase
      console.log('Sign up:', email, displayName);
    } else {
      // Sign in logic will be implemented with Firebase
      console.log('Sign in:', email);
    }
    closeAuthModal();
  } catch (error) {
    alert('Authentication error: ' + error.message);
  }
}

// Check authentication state
function checkAuthState() {
  // This will be implemented with Firebase auth state listener
  const userDisplay = document.getElementById('userDisplay');
  const authButton = document.getElementById('authButton');
  
  // For now, show as not logged in
  userDisplay.style.display = 'none';
  authButton.textContent = 'Sign In';
}

// Update home stats
function updateHomeStats() {
  // This will fetch from Firebase
  document.getElementById('totalSessions').textContent = '0';
  document.getElementById('averageScore').textContent = '0%';
  document.getElementById('streak').textContent = '0';
}

// Load scenarios
function loadScenarios() {
  const scenarioList = document.querySelector('.scenario-list');
  // This will be populated from the scenarios data
  scenarioList.innerHTML = `
    <div class="scenario-card">
      <h3>Tutorial</h3>
      <p>Learn the basics of managing cloud providers</p>
      <span class="difficulty">Easy</span>
      <button class="btn btn-primary" onclick="startScenario('tutorial')">Start</button>
    </div>
    <div class="scenario-card">
      <h3>Black Friday Rush</h3>
      <p>Handle massive traffic spikes during shopping season</p>
      <span class="difficulty">Hard</span>
      <button class="btn btn-primary" onclick="startScenario('black_friday')">Start</button>
    </div>
  `;
}

// Start scenario
window.startScenario = function(scenarioId) {
  console.log('Starting scenario:', scenarioId);
  // This will launch the terminal-based game
};

// Quiz functions
window.startQuiz = function() {
  console.log('Starting quiz');
  // Quiz implementation
};

// Update progress
function updateProgress() {
  console.log('Updating progress');
  // This will fetch progress from Firebase
}

// Flashcard functions (placeholder - actual implementation in flashcards.js)
window.previousCard = function() {
  console.log('Previous card');
};

window.nextCard = function() {
  console.log('Next card');
};

window.flipCard = function() {
  const answer = document.querySelector('.answer');
  const flipButton = document.querySelector('.card-controls .btn-primary');
  
  if (answer.style.display === 'none') {
    answer.style.display = 'block';
    flipButton.textContent = 'Hide Answer';
  } else {
    answer.style.display = 'none';
    flipButton.textContent = 'Show Answer';
  }
};

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('authModal');
  if (event.target === modal) {
    closeAuthModal();
  }
};

// Make startScenario available globally
window.startScenario = (id) => scenariosModule.startScenario(id);