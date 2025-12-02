import Node from './Node.js';

export default class Tree {
  constructor(array) {
    this.root = this.buildTree(array);
  }

  // Helper function to sort and remove duplicates
  #sortAndRemoveDuplicates(array) {
    return [...new Set(array)].sort((a, b) => a - b);
  }

  // Recursive function to build balanced BST
  #buildTreeRecursive(sortedArray, start, end) {
    if (start > end) return null;

    const mid = Math.floor((start + end) / 2);
    const node = new Node(sortedArray[mid]);

    node.left = this.#buildTreeRecursive(sortedArray, start, mid - 1);
    node.right = this.#buildTreeRecursive(sortedArray, mid + 1, end);

    return node;
  }

  // Main build function
  buildTree(array) {
    const sortedArray = this.#sortAndRemoveDuplicates(array);
    return this.#buildTreeRecursive(sortedArray, 0, sortedArray.length - 1);
  }

  insert(value, node = this.root) {
    if (node === null) return new Node(value);
    
    if (value < node.data) {
      node.left = this.insert(value, node.left);
    } else if (value > node.data) {
      node.right = this.insert(value, node.right);
    }
    
    return node;
  }

  deleteItem(value, node = this.root) {
    if (node === null) return null;

    if (value < node.data) {
      node.left = this.deleteItem(value, node.left);
    } else if (value > node.data) {
      node.right = this.deleteItem(value, node.right);
    } else {
      if (node.left === null) return node.right;
      if (node.right === null) return node.left;

      let successor = node.right;
      while (successor.left !== null) successor = successor.left;
      
      node.data = successor.data;
      node.right = this.deleteItem(successor.data, node.right);
    }

    return node;
  }

  find(value, node = this.root) {
    if (node === null) return null;
    if (value === node.data) return node;
    
    return value < node.data 
      ? this.find(value, node.left) 
      : this.find(value, node.right);
  }

  // Iterative level order
  levelOrderForEach(callback) {
    if (!callback) throw new Error("Callback function is required");
    
    const queue = [this.root];
    while (queue.length > 0) {
      const node = queue.shift();
      callback(node);
      
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  // Recursive level order (optional alternative)
  levelOrderForEachRecursive(callback) {
    if (!callback) throw new Error("Callback function is required");
    
    const queue = [this.root];
    const traverse = () => {
      if (queue.length === 0) return;
      
      const node = queue.shift();
      callback(node);
      
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
      
      traverse();
    };
    
    traverse();
  }

  inOrderForEach(callback, node = this.root) {
    if (!callback) throw new Error("Callback function is required");
    if (node === null) return;
    
    this.inOrderForEach(callback, node.left);
    callback(node);
    this.inOrderForEach(callback, node.right);
  }

  preOrderForEach(callback, node = this.root) {
    if (!callback) throw new Error("Callback function is required");
    if (node === null) return;
    
    callback(node);
    this.preOrderForEach(callback, node.left);
    this.preOrderForEach(callback, node.right);
  }

  postOrderForEach(callback, node = this.root) {
    if (!callback) throw new Error("Callback function is required");
    if (node === null) return;
    
    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node);
  }

  height(node) {
    if (node === null) return -1;
    
    const leftHeight = this.height(node.left);
    const rightHeight = this.height(node.right);
    
    return Math.max(leftHeight, rightHeight) + 1;
  }

  depth(value, node = this.root, currentDepth = 0) {
    if (node === null) return null;
    if (value === node.data) return currentDepth;
    
    if (value < node.data) {
      return this.depth(value, node.left, currentDepth + 1);
    } else {
      return this.depth(value, node.right, currentDepth + 1);
    }
  }

  isBalanced(node = this.root) {
    if (node === null) return true;
    
    const leftHeight = this.height(node.left);
    const rightHeight = this.height(node.right);
    
    const heightDiff = Math.abs(leftHeight - rightHeight);
    
    return heightDiff <= 1 && 
           this.isBalanced(node.left) && 
           this.isBalanced(node.right);
  }

  rebalance() {
    const nodes = [];
    this.inOrderForEach(node => nodes.push(node.data));
    this.root = this.buildTree(nodes);
  }
}
