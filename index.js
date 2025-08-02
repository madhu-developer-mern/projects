// 1. get(key) - Return the value of the key if the key exists in the cache, otherwise return -1.

// 2. put(key, value), Insert the value in the cache if the key is not already present or update the value of the given key if the key is already present. When the cache reaches its capacity, it should invalidate the least recently used item before inserting the new item.
// You will be given ‘Q’ queries. Each query will belong to one of these two types:
// Type 0: for get(key) operation.
// Type 1: for put(key, value) operation.
// Note :
// 1. The cache is initialized with a capacity (the maximum number of unique keys it can hold at a time).

// 2. Access to an item or key is defined as a get or a put operation on the key. The least recently used key is the one with the oldest access time.
// ChatGPT said:
// Lru Cache

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
    }

    get(key) {
        if (!this.cache.has(key)) {
            return -1;
        }
        // Move accessed key to the end to show that it was recently used
        let value = this.cache.get(key);
        this.cache.delete(key);
        this.cache.set(key, value);
        return value;
    }

    put(key, value) {
        if (this.cache.has(key)) {
            this.cache.delete(key);
        } else if (this.cache.size >= this.capacity) {
            // Remove the least recently used (first) key
            let firstKey = this.cache.keys().next().value;
            this.cache.delete(firstKey);
        }
        this.cache.set(key, value);
    }
}

// Example Usage:
let lruCache = new LRUCache(2);
lruCache.put(1, 10);
lruCache.put(2, 20);
console.log(lruCache.get(1)); // Returns 10
lruCache.put(3, 30); // Removes key 2 (Least Recently Used)
console.log(lruCache.get(2)); // Returns -1 (not found)
lruCache.put(4, 40); // Removes key 1
console.log(lruCache.get(1)); // Returns -1 (not found)
console.log(lruCache.get(3)); // Returns 30
console.log(lruCache.get(4)); // Returns 40


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// Let 'S'= “abAb”. 

// Here the characters ‘a’ and ‘A’ have frequency 1 and character ‘b’ has frequency ‘2’.  

// Therefore the sorted string is “bbAa”.  in js    



function sortByFrequency(S) {
    // Step 1: Count character frequency
    let frequency = {};
    for (let char of S) {
        frequency[char] = (frequency[char] || 0) + 1;
    }

    // Step 2: Sort characters by frequency (descending)
    let sortedChars = Object.keys(frequency).sort((a, b) => frequency[b] - frequency[a]);

    // Step 3: Build sorted string
    return sortedChars.map(char => char.repeat(frequency[char])).join('');
}

// Example Usage
console.log(sortByFrequency("abAb")); // Output: "bbAa"


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
