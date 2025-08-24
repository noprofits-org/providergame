import inquirer from 'inquirer';
import chalk from 'chalk';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

class FlashcardViewer {
  constructor() {
    this.flashcards = this.loadFlashcards();
    this.currentIndex = 0;
    this.showingAnswer = false;
    this.stats = {
      viewed: 0,
      correct: 0,
      incorrect: 0
    };
  }

  loadFlashcards() {
    try {
      const data = readFileSync(join(__dirname, '..', 'flashcards.json'), 'utf8');
      return JSON.parse(data).flashcards;
    } catch (error) {
      console.error(chalk.red('Error loading flashcards:'), error.message);
      process.exit(1);
    }
  }

  async run() {
    console.clear();
    console.log(chalk.bold.cyan('=== FCS Provider Game Flashcards ==='));
    console.log(chalk.gray('Study the game mechanics and code architecture\n'));

    while (true) {
      const card = this.flashcards[this.currentIndex];
      this.displayCard(card);
      
      const action = await this.getAction();
      
      if (action === 'quit') {
        this.displayStats();
        break;
      }
      
      this.handleAction(action);
    }
  }

  displayCard(card) {
    console.clear();
    console.log(chalk.bold.cyan('=== FCS Provider Game Flashcards ==='));
    console.log(chalk.yellow(`Card ${this.currentIndex + 1} of ${this.flashcards.length}`));
    console.log(chalk.gray(`Category: ${card.category}\n`));
    
    console.log(chalk.bold.white('Question:'));
    console.log(card.question);
    console.log();
    
    if (this.showingAnswer) {
      console.log(chalk.bold.green('Answer:'));
      console.log(card.answer);
      console.log();
    }
  }

  async getAction() {
    const choices = this.showingAnswer ? [
      { name: 'Mark as Correct', value: 'correct' },
      { name: 'Mark as Incorrect', value: 'incorrect' },
      { name: 'Next Card', value: 'next' },
      { name: 'Previous Card', value: 'prev' },
      { name: 'Jump to Card', value: 'jump' },
      { name: 'View Stats', value: 'stats' },
      { name: 'Quit', value: 'quit' }
    ] : [
      { name: 'Show Answer', value: 'show' },
      { name: 'Next Card', value: 'next' },
      { name: 'Previous Card', value: 'prev' },
      { name: 'Jump to Card', value: 'jump' },
      { name: 'View Stats', value: 'stats' },
      { name: 'Quit', value: 'quit' }
    ];

    const { action } = await inquirer.prompt([{
      type: 'list',
      name: 'action',
      message: 'Choose an action:',
      choices
    }]);

    return action;
  }

  handleAction(action) {
    switch (action) {
      case 'show':
        this.showingAnswer = true;
        this.stats.viewed++;
        break;
      case 'correct':
        this.stats.correct++;
        this.nextCard();
        break;
      case 'incorrect':
        this.stats.incorrect++;
        this.nextCard();
        break;
      case 'next':
        this.nextCard();
        break;
      case 'prev':
        this.prevCard();
        break;
      case 'jump':
        this.jumpToCard();
        break;
      case 'stats':
        this.displayStats();
        this.pause();
        break;
    }
  }

  nextCard() {
    this.currentIndex = (this.currentIndex + 1) % this.flashcards.length;
    this.showingAnswer = false;
  }

  prevCard() {
    this.currentIndex = (this.currentIndex - 1 + this.flashcards.length) % this.flashcards.length;
    this.showingAnswer = false;
  }

  async jumpToCard() {
    const { cardNumber } = await inquirer.prompt([{
      type: 'input',
      name: 'cardNumber',
      message: `Enter card number (1-${this.flashcards.length}):`,
      validate: (input) => {
        const num = parseInt(input);
        return num >= 1 && num <= this.flashcards.length ? true : 'Invalid card number';
      }
    }]);
    
    this.currentIndex = parseInt(cardNumber) - 1;
    this.showingAnswer = false;
  }

  displayStats() {
    console.log();
    console.log(chalk.bold.cyan('=== Study Statistics ==='));
    console.log(chalk.white(`Cards Viewed: ${this.stats.viewed}`));
    console.log(chalk.green(`Marked Correct: ${this.stats.correct}`));
    console.log(chalk.red(`Marked Incorrect: ${this.stats.incorrect}`));
    
    if (this.stats.viewed > 0) {
      const percentage = ((this.stats.correct / (this.stats.correct + this.stats.incorrect)) * 100) || 0;
      console.log(chalk.yellow(`Success Rate: ${percentage.toFixed(1)}%`));
    }
    console.log();
  }

  async pause() {
    await inquirer.prompt([{
      type: 'input',
      name: 'continue',
      message: 'Press Enter to continue...'
    }]);
  }
}

const viewer = new FlashcardViewer();
viewer.run().catch(console.error);