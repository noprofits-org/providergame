import inquirer from 'inquirer';
import chalk from 'chalk';
import { GameEngine } from './services/GameEngine.js';
import { displayGameState, displayMenu } from './utils/display.js';
import { scenarios } from './data/scenarios.js';

async function main() {
  console.log(chalk.bold.green('Welcome to FCS Provider Game!'));
  console.log(chalk.gray('Manage cloud infrastructure providers and keep customers satisfied.'));
  console.log();

  const scenario = await selectGameMode();
  const game = new GameEngine(scenario);
  
  if (scenario?.startMessage) {
    console.clear();
    console.log(chalk.bold.red(scenario.startMessage));
    await pause();
  }

  while (!game.isGameOver()) {
    const state = game.getState();
    displayGameState(state);
    
    if (state.eventMessage) {
      console.log(chalk.bold.yellow(`Event: ${state.eventMessage}`));
      delete state.eventMessage;
    }
    
    displayMenu();

    const { action } = await inquirer.prompt([
      {
        type: 'input',
        name: 'action',
        message: 'Choose an action:',
        validate: (input) => {
          const num = parseInt(input);
          return num >= 1 && num <= 4 ? true : 'Please enter a number between 1 and 4';
        }
      }
    ]);

    switch (parseInt(action)) {
      case 1:
        await handleCustomerAssignment(game);
        break;
      case 2:
        await handleProviderRepair(game);
        break;
      case 3:
        game.processTurn();
        break;
      case 4:
        console.log(chalk.yellow('Thanks for playing!'));
        process.exit(0);
    }
  }

  const finalState = game.getState();
  console.clear();
  
  if (game.isVictory()) {
    console.log(chalk.bold.green('VICTORY!'));
    console.log(chalk.yellow(`Scenario completed successfully!`));
  } else {
    console.log(chalk.bold.red('GAME OVER!'));
  }
  
  console.log(chalk.yellow(`Final Score - Turn: ${finalState.turn} | Money: $${finalState.money.toFixed(2)} | Reputation: ${finalState.reputation.toFixed(1)}%`));
}

async function selectGameMode() {
  const modeChoices = [
    { name: 'Classic Mode', value: 'classic' },
    { name: 'Scenario Mode', value: 'scenario' }
  ];

  const { mode } = await inquirer.prompt([
    {
      type: 'list',
      name: 'mode',
      message: 'Select game mode:',
      choices: modeChoices
    }
  ]);

  if (mode === 'classic') {
    return null;
  }

  const scenarioChoices = scenarios.map(s => ({
    name: `${s.name} - ${s.difficulty} - ${s.description}`,
    value: s
  }));

  const { scenario } = await inquirer.prompt([
    {
      type: 'list',
      name: 'scenario',
      message: 'Select a scenario:',
      choices: scenarioChoices,
      pageSize: 10
    }
  ]);

  console.clear();
  console.log(chalk.bold.cyan(`Selected: ${scenario.name}`));
  console.log(chalk.gray(scenario.description));
  console.log(chalk.yellow(`Difficulty: ${scenario.difficulty}`));
  console.log(chalk.white(`Win Conditions:`));
  console.log(chalk.white(`- Complete within ${scenario.winConditions.turns} turns`));
  console.log(chalk.white(`- Maintain at least $${scenario.winConditions.minMoney}`));
  console.log(chalk.white(`- Keep reputation above ${scenario.winConditions.minReputation}%`));
  console.log();
  await pause();

  return scenario;
}

async function handleCustomerAssignment(game) {
  const state = game.getState();
  const unassignedCustomers = state.customers.filter(c => !c.provider);
  
  if (unassignedCustomers.length === 0) {
    console.log(chalk.yellow('All customers are already assigned!'));
    await pause();
    return;
  }

  const customerChoices = unassignedCustomers.map((c, i) => ({
    name: `${c.name} (Demand: ${c.demand}, Satisfaction: ${c.satisfaction.toFixed(0)}%)`,
    value: c.id
  }));

  const { customerId } = await inquirer.prompt([
    {
      type: 'list',
      name: 'customerId',
      message: 'Select a customer:',
      choices: customerChoices
    }
  ]);

  const onlineProviders = state.providers.filter(p => p.status === 'online');
  
  if (onlineProviders.length === 0) {
    console.log(chalk.red('No providers are online!'));
    await pause();
    return;
  }
  
  const providerChoices = onlineProviders.map((p, i) => ({
    name: `${p.name} (Available: ${p.capacity - p.currentLoad})`,
    value: p.id
  }));

  const { providerId } = await inquirer.prompt([
    {
      type: 'list',
      name: 'providerId',
      message: 'Select a provider:',
      choices: providerChoices
    }
  ]);

  if (game.assignCustomerToProvider(customerId, providerId)) {
    console.log(chalk.green('Customer assigned successfully!'));
  } else {
    console.log(chalk.red('Failed to assign customer (insufficient capacity)'));
  }
  await pause();
}

async function handleProviderRepair(game) {
  const state = game.getState();
  const offlineProviders = state.providers.filter(p => p.status === 'offline');
  
  if (offlineProviders.length === 0) {
    console.log(chalk.yellow('All providers are online!'));
    await pause();
    return;
  }

  const providerChoices = offlineProviders.map(p => ({
    name: p.name,
    value: p.id
  }));

  const { providerId } = await inquirer.prompt([
    {
      type: 'list',
      name: 'providerId',
      message: 'Select a provider to repair:',
      choices: providerChoices
    }
  ]);

  if (game.repairProvider(providerId)) {
    console.log(chalk.green('Provider repaired successfully!'));
  } else {
    console.log(chalk.red('Insufficient funds to repair provider!'));
  }
  await pause();
}

async function pause() {
  await inquirer.prompt([
    {
      type: 'input',
      name: 'continue',
      message: 'Press Enter to continue...'
    }
  ]);
}

main().catch(console.error);