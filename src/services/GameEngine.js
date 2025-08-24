import { Provider } from '../models/Provider.js';
import { Customer } from '../models/Customer.js';

export class GameEngine {
  constructor(scenario = null) {
    this.scenario = scenario;
    this.gameState = this.initializeGame();
    this.customEvents = scenario?.customEvents || [];
  }

  initializeGame() {
    if (this.scenario) {
      return this.initializeFromScenario();
    }

    const providers = [
      new Provider({ name: 'AWS', reliability: 0.99, cost: 150, capacity: 2000 }),
      new Provider({ name: 'Azure', reliability: 0.98, cost: 140, capacity: 1800 }),
      new Provider({ name: 'Google Cloud', reliability: 0.97, cost: 130, capacity: 1600 }),
    ];

    const customers = Array.from({ length: 5 }, () => new Customer({}));

    return {
      providers,
      customers,
      money: 10000,
      reputation: 50,
      turn: 1,
      gameOver: false,
      scenarioId: null,
      winConditions: null
    };
  }

  initializeFromScenario() {
    const providers = this.scenario.providers.map((p, index) => {
      const provider = new Provider(p);
      if (p.status) provider.status = p.status;
      if (p.currentLoad) provider.currentLoad = p.currentLoad;
      provider.id = `preset-${index}`;
      return provider;
    });

    const customers = this.scenario.customers.map((c, index) => {
      const customer = new Customer(c);
      if (c.provider === 'preset-0') customer.provider = providers[0].id;
      else if (c.provider === 'preset-1') customer.provider = providers[1].id;
      else if (c.provider === 'preset-2') customer.provider = providers[2].id;
      return customer;
    });

    return {
      providers,
      customers,
      money: this.scenario.startingMoney,
      reputation: this.scenario.startingReputation,
      turn: 1,
      gameOver: false,
      scenarioId: this.scenario.id,
      winConditions: this.scenario.winConditions,
      startMessage: this.scenario.startMessage
    };
  }

  getState() {
    return this.gameState;
  }

  assignCustomerToProvider(customerId, providerId) {
    const customer = this.gameState.customers.find(c => c.id === customerId);
    const provider = this.gameState.providers.find(p => p.id === providerId);

    if (!customer || !provider) return false;

    if (provider.addLoad(customer.demand)) {
      if (customer.provider) {
        const oldProvider = this.gameState.providers.find(p => p.id === customer.provider);
        oldProvider?.removeLoad(customer.demand);
      }
      customer.assignProvider(providerId);
      return true;
    }
    return false;
  }

  processTurn() {
    let totalRevenue = 0;
    let totalCosts = 0;

    this.processCustomEvents();

    for (const provider of this.gameState.providers) {
      provider.simulateReliability();
      
      if (provider.status === 'online') {
        totalRevenue += provider.currentLoad * 2;
        totalCosts += provider.cost + (provider.currentLoad * 0.5);
      } else {
        totalCosts += provider.cost * 0.5;
      }
    }

    for (const customer of this.gameState.customers) {
      if (customer.provider) {
        const provider = this.gameState.providers.find(p => p.id === customer.provider);
        if (provider) {
          const serviceQuality = provider.status === 'online' ? provider.reliability : 0;
          customer.updateSatisfaction(serviceQuality);
        }
      } else {
        customer.updateSatisfaction(0);
      }

      if (customer.isChurning() && customer.provider) {
        const provider = this.gameState.providers.find(p => p.id === customer.provider);
        provider?.removeLoad(customer.demand);
        customer.removeProvider();
        this.gameState.reputation -= 5;
      }
    }

    this.gameState.money += totalRevenue - totalCosts;
    this.gameState.turn++;

    const avgSatisfaction = this.gameState.customers.reduce((sum, c) => sum + c.satisfaction, 0) / this.gameState.customers.length;
    this.gameState.reputation = Math.max(0, Math.min(100, avgSatisfaction));

    this.checkGameEnd();

    if (!this.scenario && this.gameState.turn % 3 === 0) {
      this.gameState.customers.push(new Customer({}));
    }
  }

  processCustomEvents() {
    if (!this.customEvents) return;

    const currentEvents = this.customEvents.filter(e => e.turn === this.gameState.turn);
    for (const event of currentEvents) {
      switch (event.type) {
        case 'customer_surge':
          for (let i = 0; i < event.count; i++) {
            const demand = Math.floor(Math.random() * (event.demandRange[1] - event.demandRange[0])) + event.demandRange[0];
            this.gameState.customers.push(new Customer({ demand }));
          }
          break;
        case 'satisfaction_boost':
          for (const customer of this.gameState.customers) {
            customer.satisfaction = Math.min(100, customer.satisfaction + event.amount);
          }
          if (event.message) this.gameState.eventMessage = event.message;
          break;
        case 'new_customers':
          for (let i = 0; i < event.count; i++) {
            const demand = Math.floor(Math.random() * (event.demandRange[1] - event.demandRange[0])) + event.demandRange[0];
            this.gameState.customers.push(new Customer({ demand }));
          }
          break;
      }
    }
  }

  checkGameEnd() {
    if (this.gameState.winConditions) {
      const { turns, minMoney, minReputation } = this.gameState.winConditions;
      
      if (this.gameState.turn > turns) {
        if (this.gameState.money >= minMoney && this.gameState.reputation >= minReputation) {
          this.gameState.gameOver = true;
          this.gameState.victory = true;
        } else {
          this.gameState.gameOver = true;
          this.gameState.victory = false;
        }
        return;
      }
    }

    if (this.gameState.money < 0 || this.gameState.reputation < 20) {
      this.gameState.gameOver = true;
      this.gameState.victory = false;
    }
  }

  repairProvider(providerId) {
    const provider = this.gameState.providers.find(p => p.id === providerId);
    if (provider && this.gameState.money >= 500) {
      provider.repair();
      this.gameState.money -= 500;
      return true;
    }
    return false;
  }

  isGameOver() {
    return this.gameState.gameOver;
  }

  isVictory() {
    return this.gameState.victory || false;
  }
}