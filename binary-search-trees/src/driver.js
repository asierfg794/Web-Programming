import Tree from './Tree.js';
import { prettyPrint, generateRandomArray } from './utils.js';

const driverScript = () => {
  console.log('%c=== Binary Search Trees ===', 
    'color: #3498db; font-size: 16px; font-weight: bold;');
  
  console.log('\n%cStep 1: Create BST from random numbers < 100', 
    'color: #2ecc71; font-weight: bold;');
  
  // 1. Create binary search tree
  const randomArray = generateRandomArray(15, 100);
  console.log('Initial array:', randomArray);
  
  const bst = new Tree(randomArray);
  console.log('\nTree structure:');
  prettyPrint(bst.root);
  
  // 2. Confirm tree is balanced
  console.log('\n%cStep 2: Check if tree is balanced', 
    'color: #2ecc71; font-weight: bold;');
  console.log('Is the tree balanced?', bst.isBalanced() ? '✅ Yes' : '❌ No');
  
  // 3. Print all elements in different orders
  console.log('\n%cStep 3: Print elements in different traversals', 
    'color: #2ecc71; font-weight: bold;');
  
  const collectNodes = (callback) => {
    const result = [];
    callback(node => result.push(node.data));
    return result;
  };
  
  console.log('Level Order:', collectNodes(bst.levelOrderForEach.bind(bst)));
  console.log('Pre Order:', collectNodes(bst.preOrderForEach.bind(bst)));
  console.log('Post Order:', collectNodes(bst.postOrderForEach.bind(bst)));
  console.log('In Order:', collectNodes(bst.inOrderForEach.bind(bst)));
  
  // 4. Unbalance the tree
  console.log('\n%cStep 4: Unbalance the tree', 
    'color: #e74c3c; font-weight: bold;');
  
  const largeNumbers = [101, 150, 200, 250, 300];
  console.log('Adding numbers > 100:', largeNumbers);
  largeNumbers.forEach(num => bst.insert(num));
  
  console.log('\nTree after adding large numbers:');
  prettyPrint(bst.root);
  console.log('Is the tree balanced now?', bst.isBalanced() ? '✅ Yes' : '❌ No');
  
  // 5. Balance the tree
  console.log('\n%cStep 5: Rebalance the tree', 
    'color: #f39c12; font-weight: bold;');
  bst.rebalance();
  
  console.log('\nTree after rebalancing:');
  prettyPrint(bst.root);
  console.log('Is the tree balanced now?', bst.isBalanced() ? '✅ Yes' : '❌ No');
  
  // 6. Print elements again
  console.log('\n%cStep 6: Print elements after rebalancing', 
    'color: #2ecc71; font-weight: bold;');
  
  console.log('Level Order:', collectNodes(bst.levelOrderForEach.bind(bst)));
  console.log('Pre Order:', collectNodes(bst.preOrderForEach.bind(bst)));
  console.log('Post Order:', collectNodes(bst.postOrderForEach.bind(bst)));
  console.log('In Order:', collectNodes(bst.inOrderForEach.bind(bst)));
  
  // Bonus: Additional operations demonstration
  console.log('\n%cAdditional Operations', 
    'color: #9b59b6; font-weight: bold;');
  
  // Find a node
  const testValue = randomArray[Math.floor(randomArray.length / 2)];
  const foundNode = bst.find(testValue);
  console.log(`Find node with value ${testValue}:`, 
    foundNode ? `Found (${foundNode.data})` : 'Not found');
  
  if (foundNode) {
    console.log(`Height of node ${testValue}: ${bst.height(foundNode)}`);
    console.log(`Depth of node ${testValue}: ${bst.depth(testValue)}`);
  }
  
  // Delete a node
  const deleteValue = randomArray[0];
  console.log(`\nDeleting node with value ${deleteValue}`);
  bst.deleteItem(deleteValue);
  console.log('Tree after deletion:');
  prettyPrint(bst.root);
};

// Run the driver script when the page loads
window.addEventListener('DOMContentLoaded', driverScript);
