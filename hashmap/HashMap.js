class HashMap {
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
            // Apply modulo inside loop to prevent integer overflow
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

    // Set a key-value pair
    set(key, value) {
        // Check if we need to grow the buckets
        if (this.size >= this.capacity * this.loadFactor) {
            this.grow();
        }

        const index = this.hash(key);
        this.checkBounds(index);

        // If bucket is empty, create a new bucket (array for collision handling)
        if (!this.buckets[index]) {
            this.buckets[index] = [];
        }

        // Check if key already exists (update case)
        const bucket = this.buckets[index];
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i].key === key) {
                // Key exists, update value
                bucket[i].value = value;
                return;
            }
        }

        // Key doesn't exist, add new entry
        bucket.push({ key, value });
        this.size++;
    }

    // Get value by key
    get(key) {
        const index = this.hash(key);
        this.checkBounds(index);

        const bucket = this.buckets[index];
        if (!bucket) {
            return null;
        }

        // Search for key in bucket
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i].key === key) {
                return bucket[i].value;
            }
        }

        return null;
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
            if (bucket[i].key === key) {
                return true;
            }
        }

        return false;
    }

    // Remove a key-value pair
    remove(key) {
        const index = this.hash(key);
        this.checkBounds(index);

        const bucket = this.buckets[index];
        if (!bucket) {
            return false;
        }

        // Find and remove the key
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i].key === key) {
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
                    keysArray.push(bucket[j].key);
                }
            }
        }
        
        return keysArray;
    }

    // Return array of all values
    values() {
        const valuesArray = [];
        
        for (let i = 0; i < this.buckets.length; i++) {
            const bucket = this.buckets[i];
            if (bucket) {
                for (let j = 0; j < bucket.length; j++) {
                    valuesArray.push(bucket[j].value);
                }
            }
        }
        
        return valuesArray;
    }

    // Return array of [key, value] pairs
    entries() {
        const entriesArray = [];
        
        for (let i = 0; i < this.buckets.length; i++) {
            const bucket = this.buckets[i];
            if (bucket) {
                for (let j = 0; j < bucket.length; j++) {
                    entriesArray.push([bucket[j].key, bucket[j].value]);
                }
            }
        }
        
        return entriesArray;
    }

    // Grow the hash map when load factor is exceeded
    grow() {
        console.log(`Growing hash map from capacity ${this.capacity} to ${this.capacity * 2}`);
        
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
                    this.set(bucket[j].key, bucket[j].value);
                }
            }
        }
    }

    // Helper method to visualize the hash map
    debug() {
        console.log('\n=== HashMap Debug ===');
        console.log(`Capacity: ${this.capacity}`);
        console.log(`Size: ${this.size}`);
        console.log(`Load Factor: ${this.loadFactor}`);
        console.log(`Current Load: ${(this.size / this.capacity).toFixed(2)}`);
        console.log('\nBuckets:');
        
        for (let i = 0; i < this.buckets.length; i++) {
            const bucket = this.buckets[i];
            if (bucket && bucket.length > 0) {
                const entries = bucket.map(entry => `{${entry.key}: ${entry.value}}`).join(', ');
                console.log(`  [${i}]: ${entries}`);
            }
        }
        console.log('==================\n');
    }
}

export default HashMap;
