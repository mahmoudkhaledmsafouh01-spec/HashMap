// File: src/HashMap.js

class HashMap {
  constructor(loadFactor = 0.75, initialCapacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = initialCapacity;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.size = 0;
  }

  // --- HASH FUNCTION --- //
  hash(key) {
    if (typeof key !== "string") {
      throw new Error("Keys must be strings");
    }

    let hashCode = 0;
    const prime = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (hashCode * prime + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  // --- RESIZE LOGIC --- //
  needsResize() {
    return this.size / this.capacity >= this.loadFactor;
  }

  resize() {
    const oldBuckets = this.buckets;

    this.capacity *= 2;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.size = 0;

    for (let bucket of oldBuckets) {
      for (let [key, value] of bucket) {
        this.set(key, value); // reinsertion
      }
    }
  }

  // --- SET --- //
  set(key, value) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    const bucket = this.buckets[index];

    // If key already exists → update only
    for (let entry of bucket) {
      if (entry[0] === key) {
        entry[1] = value;
        return;
      }
    }

    // Otherwise insert a new pair
    bucket.push([key, value]);
    this.size++;

    if (this.needsResize()) {
      this.resize();
    }
  }

  // --- GET --- //
  get(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    const bucket = this.buckets[index];

    for (let entry of bucket) {
      if (entry[0] === key) {
        return entry[1];
      }
    }

    return null;
  }

  // --- HAS --- //
  has(key) {
    return this.get(key) !== null;
  }

  // --- REMOVE --- //
  remove(key) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.size--;
        return true;
      }
    }

    return false;
  }

  // --- LENGTH --- //
  length() {
    return this.size;
  }

  // --- CLEAR --- //
  clear() {
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.size = 0;
  }

  // --- KEYS --- //
  keys() {
    const result = [];
    for (let bucket of this.buckets) {
      for (let [key] of bucket) {
        result.push(key);
      }
    }
    return result;
  }

  // --- VALUES --- //
  values() {
    const result = [];
    for (let bucket of this.buckets) {
      for (let [, value] of bucket) {
        result.push(value);
      }
    }
    return result;
  }

  // --- ENTRIES --- //
  entries() {
    const result = [];
    for (let bucket of this.buckets) {
      for (let pair of bucket) {
        result.push(pair);
      }
    }
    return result;
  }
}

export default HashMap;
