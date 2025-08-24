import chalk from 'chalk';

export function displayGameState(state) {
  console.clear();
  console.log(chalk.bold.cyan('=== FCS Provider Game ==='));
  if (state.scenarioId) {
    console.log(chalk.gray(`Scenario: ${state.scenarioId}`));
  }
  console.log(chalk.yellow(`Turn: ${state.turn} | Money: $${state.money.toFixed(2)} | Reputation: ${state.reputation.toFixed(1)}%`));
  
  if (state.winConditions) {
    const turnsLeft = state.winConditions.turns - state.turn + 1;
    console.log(chalk.gray(`Turns remaining: ${turnsLeft} | Target: $${state.winConditions.minMoney} & ${state.winConditions.minReputation}% reputation`));
  }
  console.log();

  console.log(chalk.bold.white('Providers:'));
  state.providers.forEach((provider, index) => {
    const utilization = provider.capacity > 0 ? (provider.currentLoad / provider.capacity * 100).toFixed(1) : 0;
    const statusColor = provider.status === 'online' ? chalk.green : chalk.red;
    console.log(
      `${index + 1}. ${chalk.bold(provider.name)} - ` +
      `Status: ${statusColor(provider.status)} | ` +
      `Load: ${provider.currentLoad}/${provider.capacity} (${utilization}%) | ` +
      `Reliability: ${(provider.reliability * 100).toFixed(1)}% | ` +
      `Cost: $${provider.cost}`
    );
  });

  console.log();
  console.log(chalk.bold.white('Customers:'));
  state.customers.forEach((customer, index) => {
    const satisfactionColor = customer.satisfaction > 70 ? chalk.green : 
                            customer.satisfaction > 30 ? chalk.yellow : chalk.red;
    const providerName = customer.provider ? 
      state.providers.find(p => p.id === customer.provider)?.name || 'Unknown' : 
      'Unassigned';
    
    console.log(
      `${index + 1}. ${chalk.bold(customer.name)} - ` +
      `Demand: ${customer.demand} | ` +
      `Satisfaction: ${satisfactionColor(customer.satisfaction.toFixed(1) + '%')} | ` +
      `Provider: ${providerName}`
    );
  });
}

export function displayMenu() {
  console.log();
  console.log(chalk.bold.cyan('Actions:'));
  console.log('1. Assign customer to provider');
  console.log('2. Repair offline provider ($500)');
  console.log('3. Next turn');
  console.log('4. Quit');
  console.log();
}