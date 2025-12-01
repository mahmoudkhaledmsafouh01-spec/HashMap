// File: src/HashSet.js

import HashMap from "./HashMap.js";

class HashSet {
  constructor() {
    this.map = new HashMap();
  }

  add(key) {
    this.map.set(key, true);
  }

  has(key) {
    return this.map.has(key);
  }

  remove(key) {
    return this.map.remove(key);
  }

  size() {
    return this.map.length();
  }

  clear() {
    this.map.clear();
  }

  values() {
    return this.map.keys();
  }
}

export default HashSet;
