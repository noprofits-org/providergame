export class Customer {
  constructor(data = {}) {
    this.id = data.id || Math.random().toString(36).substr(2, 9);
    this.name = data.name || this.generateCustomerName();
    this.demand = data.demand || Math.floor(Math.random() * 100) + 50;
    this.satisfaction = data.satisfaction || 100;
    this.provider = data.provider;
  }

  generateCustomerName() {
    const prefixes = ['Tech', 'Global', 'Digital', 'Cloud', 'Data', 'Smart'];
    const suffixes = ['Corp', 'Inc', 'Solutions', 'Systems', 'Services', 'Labs'];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    return `${prefix} ${suffix}`;
  }

  updateSatisfaction(serviceQuality) {
    const change = (serviceQuality - 0.8) * 10;
    this.satisfaction = Math.max(0, Math.min(100, this.satisfaction + change));
  }

  isChurning() {
    return this.satisfaction < 30;
  }

  assignProvider(providerId) {
    this.provider = providerId;
  }

  removeProvider() {
    this.provider = undefined;
    this.satisfaction = Math.max(0, this.satisfaction - 20);
  }
}