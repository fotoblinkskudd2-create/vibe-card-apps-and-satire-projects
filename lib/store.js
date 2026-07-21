import fs from 'node:fs/promises';
import path from 'node:path';

// JSON-file-backed card store with an in-memory cache. Writes are serialized
// through a queue so concurrent requests can't interleave file writes.
export class CardStore {
  constructor({ dataDir = './data', maxCards = 500, filename = 'cards.json' } = {}) {
    this.filePath = path.join(dataDir, filename);
    this.dataDir = dataDir;
    this.maxCards = maxCards;
    this.cards = [];
    this.writeQueue = Promise.resolve();
  }

  async init() {
    await fs.mkdir(this.dataDir, { recursive: true });
    try {
      const raw = await fs.readFile(this.filePath, 'utf8');
      const parsed = JSON.parse(raw);
      this.cards = Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      if (error.code !== 'ENOENT') {
        console.error(`Could not read ${this.filePath}, starting empty:`, error.message);
      }
      this.cards = [];
    }
    return this;
  }

  #persist() {
    this.writeQueue = this.writeQueue.then(() =>
      fs.writeFile(this.filePath, JSON.stringify(this.cards, null, 2))
    ).catch(error => {
      console.error('Failed to persist cards:', error.message);
    });
    return this.writeQueue;
  }

  async add(card) {
    this.cards.unshift(card);
    if (this.cards.length > this.maxCards) {
      this.cards.length = this.maxCards;
    }
    await this.#persist();
    return card;
  }

  list({ limit = 50, offset = 0 } = {}) {
    return this.cards.slice(offset, offset + limit);
  }

  get(id) {
    return this.cards.find(card => card.id === id) || null;
  }

  async delete(id) {
    const index = this.cards.findIndex(card => card.id === id);
    if (index === -1) return false;
    this.cards.splice(index, 1);
    await this.#persist();
    return true;
  }

  async clear() {
    this.cards = [];
    await this.#persist();
  }

  stats() {
    const byRarity = {};
    const byCategory = {};
    for (const card of this.cards) {
      byRarity[card.rarity] = (byRarity[card.rarity] || 0) + 1;
      byCategory[card.category] = (byCategory[card.category] || 0) + 1;
    }
    return {
      totalCards: this.cards.length,
      byRarity,
      byCategory,
      newestCard: this.cards[0]?.timestamp || null,
      oldestCard: this.cards[this.cards.length - 1]?.timestamp || null
    };
  }
}
