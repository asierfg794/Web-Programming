class HashSet {
    constructor(initialCapacity = 16, loadFactor = 0.75) {
        this.buckets = new Array(initialCapacity);
        this.capacity = initialCapacity;
        this.loadFactor = loadFactor;
        this.size = 0;
    }

    // Hash function with overflow protection
    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;
        
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }
        
        return hashCode;
    }

    // Check if index is within bounds
    checkBounds(index) {
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }
    }

    // Add a key to the set
    add(key) {
        // Check if we need to grow the buckets
        if (this.size >= this.capacity * this.loadFactor) {
            this.grow();
        }

        const index = this.hash(key);
        this.checkBounds(index);

        // If bucket is empty, create a new bucket
        if (!this.buckets[index]) {
            this.buckets[index] = [];
        }

        const bucket = this.buckets[index];

        // Check if key already exists
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i] === key) {
                return false; // Key already exists, no duplicate
            }
        }

        // Key doesn't exist, add it
        bucket.push(key);
        this.size++;
        return true;
    }

    // Check if key exists
    has(key) {
        const index = this.hash(key);
        this.checkBounds(index);

        const bucket = this.buckets[index];
        if (!bucket) {
            return false;
        }

        // Search for key in bucket
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i] === key) {
                return true;
            }
        }

        return false;
    }

    // Remove a key
    remove(key) {
        const index = this.hash(key);
        this.checkBounds(index);

        const bucket = this.buckets[index];
        if (!bucket) {
            return false;
        }

        // Find and remove the key
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i] === key) {
                bucket.splice(i, 1);
                this.size--;
                
                // Clean up empty bucket
                if (bucket.length === 0) {
                    this.buckets[index] = undefined;
                }
                
                return true;
            }
        }

        return false;
    }

    // Return number of stored keys
    length() {
        return this.size;
    }

    // Clear all entries
    clear() {
        this.buckets = new Array(this.capacity);
        this.size = 0;
    }

    // Return array of all keys
    keys() {
        const keysArray = [];
        
        for (let i = 0; i < this.buckets.length; i++) {
            const bucket = this.buckets[i];
            if (bucket) {
                for (let j = 0; j < bucket.length; j++) {
                    keysArray.push(bucket[j]);
                }
            }
        }
        
        return keysArray;
    }

    // Grow the hash set when load factor is exceeded
    grow() {
        console.log(`Growing hash set from capacity ${this.capacity} to ${this.capacity * 2}`);
        
        const oldBuckets = this.buckets;
        const oldCapacity = this.capacity;
        
        // Double the capacity
        this.capacity *= 2;
        this.buckets = new Array(this.capacity);
        this.size = 0;

        // Rehash all existing entries
        for (let i = 0; i < oldCapacity; i++) {
            const bucket = oldBuckets[i];
            if (bucket) {
                for (let j = 0; j < bucket.length; j++) {
                    this.add(bucket[j]);
                }
            }
        }
    }

    // Helper method to visualize the hash set
    debug() {
        console.log('\n=== HashSet Debug ===');
        console.log(`Capacity: ${this.capacity}`);
        console.log(`Size: ${this.size}`);
        console.log(`Load Factor: ${this.loadFactor}`);
        console.log(`Current Load: ${(this.size / this.capacity).toFixed(2)}`);
        console.log('\nBuckets:');
        
        for (let i = 0; i < this.buckets.length; i++) {
            const bucket = this.buckets[i];
            if (bucket && bucket.length > 0) {
                console.log(`  [${i}]: [${bucket.join(', ')}]`);
            }
        }
        console.log('==================\n');
    }
}

export default HashSet;
