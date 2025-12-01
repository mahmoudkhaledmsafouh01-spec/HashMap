// File: test/testHashMap.js

import HashMap from "../src/HashMap.js";

const test = new HashMap(0.75);

// Initial data
test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

console.log("Length:", test.length()); // 12
console.log("Capacity:", test.capacity); // 16

// Overwrite some values
test.set("apple", "dark red");
test.set("dog", "light brown");

console.log("After overwrite length:", test.length()); // still 12

// Trigger resize
test.set("moon", "silver");

console.log("New capacity after resize:", test.capacity); // 32
console.log("New length:", test.length()); // 13

// Test methods
console.log("Get lion:", test.get("lion"));
console.log("Has frog:", test.has("frog"));
console.log("Remove hat:", test.remove("hat"));
console.log("Keys:", test.keys());
console.log("Values:", test.values());
console.log("Entries:", test.entries());
