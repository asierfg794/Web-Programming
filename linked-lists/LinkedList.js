import Node from './Node.js';

// LinkedList class represents the full linked list
class LinkedList {
    constructor() {
        this.headNode = null;
    }

    // Adds a new node containing value to the end of the list
    append(value) {
        const newNode = new Node(value);

        // If list is empty, make new node the head
        if (this.headNode === null) {
            this.headNode = newNode;
            return;
        }

        // Otherwise, traverse to the end and add new node
        let current = this.headNode;
        while (current.nextNode !== null) {
            current = current.nextNode;
        }
        current.nextNode = newNode;
    }

    // Adds a new node containing value to the start of the list
    prepend(value) {
        const newNode = new Node(value);
        newNode.nextNode = this.headNode;
        this.headNode = newNode;
    }

    // Returns the total number of nodes in the list
    size() {
        let count = 0;
        let current = this.headNode;

        while (current !== null) {
            count++;
            current = current.nextNode;
        }

        return count;
    }

    // Returns the first node in the list
    head() {
        return this.headNode;
    }

    // Returns the last node in the list
    tail() {
        if (this.headNode === null) {
            return null;
        }

        let current = this.headNode;
        while (current.nextNode !== null) {
            current = current.nextNode;
        }

        return current;
    }

    // Returns the node at the given index
    at(index) {
        if (index < 0) {
            return null;
        }

        let current = this.headNode;
        let currentIndex = 0;

        while (current !== null) {
            if (currentIndex === index) {
                return current;
            }
            current = current.nextNode;
            currentIndex++;
        }

        return null; // Index out of bounds
    }

    // Removes the last element from the list
    pop() {
        // If list is empty
        if (this.headNode === null) {
            return null;
        }

        // If there's only one node
        if (this.headNode.nextNode === null) {
            const removedNode = this.headNode;
            this.headNode = null;
            return removedNode;
        }

        // Traverse to second-to-last node
        let current = this.headNode;
        while (current.nextNode.nextNode !== null) {
            current = current.nextNode;
        }

        const removedNode = current.nextNode;
        current.nextNode = null;
        return removedNode;
    }

    // Returns true if the passed in value is in the list, otherwise returns false
    contains(value) {
        let current = this.headNode;

        while (current !== null) {
            if (current.value === value) {
                return true;
            }
            current = current.nextNode;
        }

        return false;
    }

    // Returns the index of the node containing value, or null if not found
    find(value) {
        let current = this.headNode;
        let index = 0;

        while (current !== null) {
            if (current.value === value) {
                return index;
            }
            current = current.nextNode;
            index++;
        }

        return null;
    }

    // Represents LinkedList as a string
    // Format: ( value ) -> ( value ) -> ( value ) -> null
    toString() {
        let result = '';
        let current = this.headNode;

        while (current !== null) {
            result += `( ${current.value} ) -> `;
            current = current.nextNode;
        }

        result += 'null';
        return result;
    }

    // EXTRA CREDIT: Inserts a new node with the provided value at the given index
    insertAt(value, index) {
        if (index < 0) {
            return false;
        }

        // If inserting at the beginning
        if (index === 0) {
            this.prepend(value);
            return true;
        }

        // Find the node before the insertion point
        const previousNode = this.at(index - 1);

        // If index is out of bounds
        if (previousNode === null) {
            return false;
        }

        const newNode = new Node(value);
        newNode.nextNode = previousNode.nextNode;
        previousNode.nextNode = newNode;
        return true;
    }

    // EXTRA CREDIT: Removes the node at the given index
    removeAt(index) {
        if (index < 0 || this.headNode === null) {
            return null;
        }

        // If removing the first node
        if (index === 0) {
            const removedNode = this.headNode;
            this.headNode = this.headNode.nextNode;
            return removedNode;
        }

        // Find the node before the one to remove
        const previousNode = this.at(index - 1);

        // If index is out of bounds or no next node
        if (previousNode === null || previousNode.nextNode === null) {
            return null;
        }

        const removedNode = previousNode.nextNode;
        previousNode.nextNode = removedNode.nextNode;
        return removedNode;
    }
}

export default LinkedList;
