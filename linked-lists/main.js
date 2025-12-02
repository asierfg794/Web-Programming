import LinkedList from './LinkedList.js';

console.log("=== LINKED LIST TESTS ===\n");

// Create a new linked list
const list = new LinkedList();

// Test append
console.log("1. Testing append:");
list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
console.log(list.toString());
console.log("Expected: ( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null\n");

// Test size
console.log("2. Testing size:");
console.log("Size:", list.size());
console.log("Expected: 6\n");

// Test head
console.log("3. Testing head:");
console.log("Head:", list.head().value);
console.log("Expected: dog\n");

// Test tail
console.log("4. Testing tail:");
console.log("Tail:", list.tail().value);
console.log("Expected: turtle\n");

// Test at
console.log("5. Testing at(index):");
console.log("at(0):", list.at(0).value);
console.log("at(2):", list.at(2).value);
console.log("at(5):", list.at(5).value);
console.log("at(10):", list.at(10));
console.log("Expected: dog, parrot, turtle, null\n");

// Test prepend
console.log("6. Testing prepend:");
list.prepend("fish");
console.log(list.toString());
console.log("Expected: ( fish ) -> ( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null\n");

// Test contains
console.log("7. Testing contains:");
console.log("Contains 'cat':", list.contains("cat"));
console.log("Contains 'hamster':", list.contains("hamster"));
console.log("Contains 'elephant':", list.contains("elephant"));
console.log("Expected: true, true, false\n");

// Test find
console.log("8. Testing find:");
console.log("Find 'parrot':", list.find("parrot"));
console.log("Find 'snake':", list.find("snake"));
console.log("Find 'elephant':", list.find("elephant"));
console.log("Expected: 3, 5, null\n");

// Test pop
console.log("9. Testing pop:");
const popped = list.pop();
console.log("Popped value:", popped.value);
console.log(list.toString());
console.log("Expected: turtle removed\n");

// Test insertAt (EXTRA CREDIT)
console.log("10. Testing insertAt (Extra Credit):");
list.insertAt("rabbit", 2);
console.log(list.toString());
console.log("Expected: rabbit inserted at index 2\n");

list.insertAt("bird", 0);
console.log(list.toString());
console.log("Expected: bird inserted at beginning\n");

// Test removeAt (EXTRA CREDIT)
console.log("11. Testing removeAt (Extra Credit):");
const removed = list.removeAt(3);
console.log("Removed value:", removed.value);
console.log(list.toString());
console.log("Expected: parrot removed from index 3\n");

list.removeAt(0);
console.log(list.toString());
console.log("Expected: bird removed from beginning\n");

// Additional comprehensive tests
console.log("\n=== COMPREHENSIVE TESTS ===\n");

// Test with empty list
const emptyList = new LinkedList();
console.log("12. Empty list tests:");
console.log("Empty list toString:", emptyList.toString());
console.log("Empty list size:", emptyList.size());
console.log("Empty list head:", emptyList.head());
console.log("Empty list tail:", emptyList.tail());
console.log("Empty list pop:", emptyList.pop());
console.log();

// Test with single element
const singleList = new LinkedList();
singleList.append("solo");
console.log("13. Single element tests:");
console.log("Single list:", singleList.toString());
console.log("Size:", singleList.size());
console.log("Head:", singleList.head().value);
console.log("Tail:", singleList.tail().value);
console.log();

// Pop from single element list
singleList.pop();
console.log("After pop:", singleList.toString());
console.log("Size after pop:", singleList.size());
console.log();

// Test with numbers
const numberList = new LinkedList();
console.log("14. Number list tests:");
for (let i = 1; i <= 5; i++) {
    numberList.append(i);
}
console.log("Number list:", numberList.toString());
console.log("Find 3:", numberList.find(3));
console.log("Contains 4:", numberList.contains(4));
console.log("At index 2:", numberList.at(2).value);
console.log();

// Edge case tests
console.log("15. Edge case tests:");
const edgeList = new LinkedList();
edgeList.append("a");
edgeList.append("b");
edgeList.append("c");

console.log("Original:", edgeList.toString());
edgeList.insertAt("x", 10); // Out of bounds
console.log("After insertAt(10) - should not change:", edgeList.toString());
edgeList.removeAt(-1); // Negative index
console.log("After removeAt(-1) - should not change:", edgeList.toString());
console.log("At(-5):", edgeList.at(-5)); // Negative index
console.log("At(100):", edgeList.at(100)); // Out of bounds
console.log();

// Final state of original list
console.log("=== FINAL STATE ===");
console.log("Main list:", list.toString());
console.log("Size:", list.size());
console.log("Head:", list.head().value);
console.log("Tail:", list.tail().value);
