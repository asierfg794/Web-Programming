import HashMap from './HashMap.js';
import HashSet from './HashSet.js';

console.log("=== HASH MAP TESTS ===\n");

// Create a new HashMap instance
const test = new HashMap();

console.log("1. Initial state:");
console.log(`Capacity: ${test.capacity}`);
console.log(`Load Factor: ${test.loadFactor}`);
console.log(`Size: ${test.length()}\n`);

// Populate the hash map
console.log("2. Populating hash map with 12 entries:");
test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log(`Size after adding 12 entries: ${test.length()}`);
console.log(`Current load: ${(test.length() / test.capacity).toFixed(2)}`);
console.log(`Load factor threshold: ${test.loadFactor}`);
test.debug();

// Test overwriting values (should not change size)
console.log("3. Testing overwriting existing keys:");
console.log(`Size before overwriting: ${test.length()}`);
test.set('apple', 'green'); // Changed from 'red' to 'green'
test.set('banana', 'brown'); // Changed from 'yellow' to 'brown'
test.set('carrot', 'purple'); // Changed from 'orange' to 'purple'
console.log(`Size after overwriting: ${test.length()}`);
console.log(`apple is now: ${test.get('apple')}`);
console.log(`banana is now: ${test.get('banana')}`);
console.log(`carrot is now: ${test.get('carrot')}\n`);

// Add 13th entry to trigger growth
console.log("4. Adding 13th entry to trigger growth:");
console.log(`Size before: ${test.length()}`);
console.log(`Capacity before: ${test.capacity}\n`);

test.set('moon', 'silver');

console.log(`Size after: ${test.length()}`);
console.log(`Capacity after: ${test.capacity}`);
console.log(`New load: ${(test.length() / test.capacity).toFixed(2)}\n`);
test.debug();

// Test overwriting after growth
console.log("5. Testing overwriting after growth:");
console.log(`Size before overwriting: ${test.length()}`);
test.set('moon', 'white'); // Changed from 'silver' to 'white'
test.set('grape', 'green'); // Changed from 'purple' to 'green'
console.log(`Size after overwriting: ${test.length()}`);
console.log(`moon is now: ${test.get('moon')}`);
console.log(`grape is now: ${test.get('grape')}\n`);

// Test get method
console.log("6. Testing get() method:");
console.log(`get('apple'): ${test.get('apple')}`);
console.log(`get('dog'): ${test.get('dog')}`);
console.log(`get('moon'): ${test.get('moon')}`);
console.log(`get('nonexistent'): ${test.get('nonexistent')}\n`);

// Test has method
console.log("7. Testing has() method:");
console.log(`has('apple'): ${test.has('apple')}`);
console.log(`has('elephant'): ${test.has('elephant')}`);
console.log(`has('moon'): ${test.has('moon')}`);
console.log(`has('sun'): ${test.has('sun')}\n`);

// Test remove method
console.log("8. Testing remove() method:");
console.log(`Size before removal: ${test.length()}`);
console.log(`remove('apple'): ${test.remove('apple')}`);
console.log(`remove('dog'): ${test.remove('dog')}`);
console.log(`remove('moon'): ${test.remove('moon')}`);
console.log(`Size after removal: ${test.length()}`);
console.log(`has('apple') after removal: ${test.has('apple')}`);
console.log(`remove('nonexistent'): ${test.remove('nonexistent')}\n`);

// Test keys method
console.log("9. Testing keys() method:");
const keys = test.keys();
console.log(`Keys: [${keys.join(', ')}]`);
console.log(`Number of keys: ${keys.length}\n`);

// Test values method
console.log("10. Testing values() method:");
const values = test.values();
console.log(`Values: [${values.join(', ')}]`);
console.log(`Number of values: ${values.length}\n`);

// Test entries method
console.log("11. Testing entries() method:");
const entries = test.entries();
console.log("Entries:");
entries.forEach(([key, value]) => {
    console.log(`  ${key}: ${value}`);
});
console.log(`Number of entries: ${entries.length}\n`);

// Test length method
console.log("12. Testing length() method:");
console.log(`Current length: ${test.length()}\n`);

// Test clear method
console.log("13. Testing clear() method:");
console.log(`Size before clear: ${test.length()}`);
test.clear();
console.log(`Size after clear: ${test.length()}`);
console.log(`Keys after clear: [${test.keys().join(', ')}]`);
console.log(`has('banana') after clear: ${test.has('banana')}\n`);

// Collision handling test
console.log("14. Testing collision handling:");
const collisionTest = new HashMap(4); // Small capacity to force collisions
collisionTest.set('test1', 'value1');
collisionTest.set('test2', 'value2');
collisionTest.set('test3', 'value3');
collisionTest.set('test4', 'value4');
collisionTest.debug();
console.log("All values retrieved correctly:");
console.log(`  test1: ${collisionTest.get('test1')}`);
console.log(`  test2: ${collisionTest.get('test2')}`);
console.log(`  test3: ${collisionTest.get('test3')}`);
console.log(`  test4: ${collisionTest.get('test4')}\n`);

// Edge cases
console.log("15. Testing edge cases:");
const edgeTest = new HashMap();
console.log(`get() on empty map: ${edgeTest.get('key')}`);
console.log(`has() on empty map: ${edgeTest.has('key')}`);
console.log(`remove() on empty map: ${edgeTest.remove('key')}`);
console.log(`keys() on empty map: [${edgeTest.keys().join(', ')}]`);
console.log(`values() on empty map: [${edgeTest.values().join(', ')}]`);
console.log(`entries() on empty map length: ${edgeTest.entries().length}\n`);

// =============================================
// HASH SET TESTS (EXTRA CREDIT)
// =============================================

console.log("\n=== HASH SET TESTS (EXTRA CREDIT) ===\n");

const hashSet = new HashSet();

console.log("1. Testing add() method:");
console.log(`add('apple'): ${hashSet.add('apple')}`);
console.log(`add('banana'): ${hashSet.add('banana')}`);
console.log(`add('carrot'): ${hashSet.add('carrot')}`);
console.log(`add('apple') again: ${hashSet.add('apple')}`); // Should return false
console.log(`Size: ${hashSet.length()}\n`);

console.log("2. Adding more elements:");
hashSet.add('dog');
hashSet.add('elephant');
hashSet.add('frog');
hashSet.add('grape');
hashSet.add('hat');
hashSet.add('ice cream');
hashSet.add('jacket');
hashSet.add('kite');
hashSet.add('lion');
console.log(`Size after adding 12 elements: ${hashSet.length()}\n`);
hashSet.debug();

console.log("3. Testing has() method:");
console.log(`has('apple'): ${hashSet.has('apple')}`);
console.log(`has('banana'): ${hashSet.has('banana')}`);
console.log(`has('orange'): ${hashSet.has('orange')}\n`);

console.log("4. Triggering growth:");
hashSet.add('moon');
console.log(`Size after adding 13th element: ${hashSet.length()}`);
console.log(`Capacity: ${hashSet.capacity}\n`);
hashSet.debug();

console.log("5. Testing remove() method:");
console.log(`remove('apple'): ${hashSet.remove('apple')}`);
console.log(`remove('dog'): ${hashSet.remove('dog')}`);
console.log(`Size after removal: ${hashSet.length()}`);
console.log(`has('apple'): ${hashSet.has('apple')}\n`);

console.log("6. Testing keys() method:");
console.log(`Keys: [${hashSet.keys().join(', ')}]\n`);

console.log("7. Testing clear() method:");
hashSet.clear();
console.log(`Size after clear: ${hashSet.length()}`);
console.log(`Keys after clear: [${hashSet.keys().join(', ')}]\n`);

console.log("=== ALL TESTS COMPLETED ===");
