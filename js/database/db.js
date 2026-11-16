/* ==========================================================================
   CYBER HASHIRA ACADEMY — IndexedDB Storage Engine
   Local-first, resilient, Promise-based client database
   ========================================================================== */

import { DB_NAME, DB_VERSION, STORES, DEFAULT_USER, INITIAL_SKILLS, INITIAL_PROGRESS } from './stores.js';

class DatabaseService {
  constructor() {
    this.db = null;
    this._initPromise = null;
  }

  async init() {
    if (this.db) return this.db;
    if (this._initPromise) return this._initPromise;

    this._initPromise = new Promise((resolve, reject) => {
      // Check for browser IndexedDB support
      const indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
      if (!indexedDB) {
        console.error('IndexedDB is not supported by this browser environment.');
        return reject(new Error('IndexedDB not supported'));
      }

      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;

        // Create Object Stores if they don't exist
        if (!db.objectStoreNames.contains(STORES.USERS)) {
          db.createObjectStore(STORES.USERS, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORES.PROGRESS)) {
          db.createObjectStore(STORES.PROGRESS, { keyPath: 'userId' });
        }
        if (!db.objectStoreNames.contains(STORES.SKILLS)) {
          const skillStore = db.createObjectStore(STORES.SKILLS, { keyPath: 'id' });
          skillStore.createIndex('category', 'category', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORES.ASSIGNMENTS)) {
          const assignStore = db.createObjectStore(STORES.ASSIGNMENTS, { keyPath: 'id' });
          assignStore.createIndex('rank', 'rank', { unique: false });
          assignStore.createIndex('status', 'status', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORES.LABS)) {
          const labStore = db.createObjectStore(STORES.LABS, { keyPath: 'id' });
          labStore.createIndex('rank', 'rank', { unique: false });
          labStore.createIndex('status', 'status', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORES.EXAMS)) {
          const examStore = db.createObjectStore(STORES.EXAMS, { keyPath: 'id' });
          examStore.createIndex('examId', 'examId', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORES.EVIDENCE)) {
          const evStore = db.createObjectStore(STORES.EVIDENCE, { keyPath: 'id' });
          evStore.createIndex('labId', 'labId', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORES.NOTES)) {
          db.createObjectStore(STORES.NOTES, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORES.FLASHCARDS)) {
          db.createObjectStore(STORES.FLASHCARDS, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORES.AUDIT_LOGS)) {
          const auditStore = db.createObjectStore(STORES.AUDIT_LOGS, { keyPath: 'id', autoIncrement: true });
          auditStore.createIndex('timestamp', 'timestamp', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORES.SETTINGS)) {
          db.createObjectStore(STORES.SETTINGS, { keyPath: 'key' });
        }
      };

      request.onsuccess = async (event) => {
        this.db = event.target.result;
        try {
          await this.seedInitialData();
          resolve(this.db);
        } catch (err) {
          console.error('Error during database seeding:', err);
          resolve(this.db);
        }
      };

      request.onerror = (event) => {
        console.error('IndexedDB open error:', event.target.error);
        reject(event.target.error);
      };
    });

    return this._initPromise;
  }

  async seedInitialData() {
    // Check if user already exists
    const user = await this.get(STORES.USERS, DEFAULT_USER.id);
    if (!user) {
      await this.put(STORES.USERS, DEFAULT_USER);
    }

    // Check if progress exists
    const progress = await this.get(STORES.PROGRESS, DEFAULT_USER.id);
    if (!progress) {
      await this.put(STORES.PROGRESS, INITIAL_PROGRESS);
    }

    // Check if skills are seeded
    const skills = await this.getAll(STORES.SKILLS);
    if (!skills || skills.length === 0) {
      for (const skill of INITIAL_SKILLS) {
        await this.put(STORES.SKILLS, skill);
      }
    }
  }

  async get(storeName, key) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([storeName], 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async getAll(storeName) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([storeName], 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async put(storeName, value) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([storeName], 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.put(value);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async delete(storeName, key) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([storeName], 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.delete(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async clear(storeName) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([storeName], 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.clear();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
}

export const db = new DatabaseService();
