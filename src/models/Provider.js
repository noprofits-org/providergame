export class Provider {
  constructor(data = {}) {
    this.id = data.id || Math.random().toString(36).substr(2, 9);
    this.name = data.name || 'Provider';
    this.reliability = data.reliability || 0.95;
    this.cost = data.cost || 100;
    this.capacity = data.capacity || 1000;
    this.currentLoad = data.currentLoad || 0;
    this.status = data.status || 'online';
  }

  addLoad(amount) {
    if (this.currentLoad + amount <= this.capacity && this.status === 'online') {
      this.currentLoad += amount;
      return true;
    }
    return false;
  }

  removeLoad(amount) {
    this.currentLoad = Math.max(0, this.currentLoad - amount);
  }

  getUtilization() {
    return this.capacity > 0 ? this.currentLoad / this.capacity : 0;
  }

  simulateReliability() {
    if (this.status === 'online' && Math.random() > this.reliability) {
      this.status = 'offline';
    }
  }

  repair() {
    if (this.status === 'offline') {
      this.status = 'online';
    }
  }
}