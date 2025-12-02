// Merge Sort Implementation

// Helper function to merge two sorted arrays
function merge(left, right) {
    const result = [];
    let leftIndex = 0;
    let rightIndex = 0;

    // Compare elements from left and right arrays and add smaller one to result
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] < right[rightIndex]) {
            result.push(left[leftIndex]);
            leftIndex++;
        } else {
            result.push(right[rightIndex]);
            rightIndex++;
        }
    }

    // Add remaining elements from left array (if any)
    while (leftIndex < left.length) {
        result.push(left[leftIndex]);
        leftIndex++;
    }

    // Add remaining elements from right array (if any)
    while (rightIndex < right.length) {
        result.push(right[rightIndex]);
        rightIndex++;
    }

    return result;
}

// Main merge sort function
function mergeSort(array) {
    // Base case: arrays with 0 or 1 element are already sorted
    if (array.length <= 1) {
        return array;
    }

    // Divide the array into two halves
    const middle = Math.floor(array.length / 2);
    const left = array.slice(0, middle);
    const right = array.slice(middle);

    // Recursively sort both halves and merge them
    return merge(mergeSort(left), mergeSort(right));
}

// Merge sort with visualization (optional - to understand the process)
function mergeSortWithLogs(array, depth = 0) {
    const indent = "  ".repeat(depth);
    console.log(`${indent}Sorting:`, array);

    // Base case
    if (array.length <= 1) {
        console.log(`${indent}Base case reached:`, array);
        return array;
    }

    // Divide
    const middle = Math.floor(array.length / 2);
    const left = array.slice(0, middle);
    const right = array.slice(middle);

    console.log(`${indent}Split into: LEFT=${JSON.stringify(left)}, RIGHT=${JSON.stringify(right)}`);

    // Conquer
    const sortedLeft = mergeSortWithLogs(left, depth + 1);
    const sortedRight = mergeSortWithLogs(right, depth + 1);

    // Combine
    const merged = merge(sortedLeft, sortedRight);
    console.log(`${indent}Merged:`, merged);

    return merged;
}

// Test Cases
console.log("=== MERGE SORT TESTS ===\n");

console.log("Test 1: Empty array");
console.log("Input:", []);
console.log("Output:", mergeSort([]));
console.log("Expected: []\n");

console.log("Test 2: Single element");
console.log("Input:", [73]);
console.log("Output:", mergeSort([73]));
console.log("Expected: [73]\n");

console.log("Test 3: Already sorted");
console.log("Input:", [1, 2, 3, 4, 5]);
console.log("Output:", mergeSort([1, 2, 3, 4, 5]));
console.log("Expected: [1, 2, 3, 4, 5]\n");

console.log("Test 4: Unsorted with duplicates");
console.log("Input:", [3, 2, 1, 13, 8, 5, 0, 1]);
console.log("Output:", mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log("Expected: [0, 1, 1, 2, 3, 5, 8, 13]\n");

console.log("Test 5: Four elements");
console.log("Input:", [105, 79, 100, 110]);
console.log("Output:", mergeSort([105, 79, 100, 110]));
console.log("Expected: [79, 100, 105, 110]\n");

console.log("Test 6: Reverse sorted");
console.log("Input:", [9, 8, 7, 6, 5, 4, 3, 2, 1]);
console.log("Output:", mergeSort([9, 8, 7, 6, 5, 4, 3, 2, 1]));
console.log("Expected: [1, 2, 3, 4, 5, 6, 7, 8, 9]\n");

console.log("Test 7: Negative numbers");
console.log("Input:", [-5, 3, -1, 7, -9, 2]);
console.log("Output:", mergeSort([-5, 3, -1, 7, -9, 2]));
console.log("Expected: [-9, -5, -1, 2, 3, 7]\n");

console.log("Test 8: Large array");
console.log("Input:", [38, 27, 43, 3, 9, 82, 10]);
console.log("Output:", mergeSort([38, 27, 43, 3, 9, 82, 10]));
console.log("Expected: [3, 9, 10, 27, 38, 43, 82]\n");

// Visualization example
console.log("\n=== MERGE SORT WITH VISUALIZATION ===\n");
console.log("Sorting [3, 2, 1, 13, 8, 5, 0, 1]:\n");
const visualResult = mergeSortWithLogs([3, 2, 1, 13, 8, 5, 0, 1]);
console.log("\nFinal sorted array:", visualResult);

// Performance comparison
console.log("\n=== PERFORMANCE TEST ===");
function generateRandomArray(size) {
    return Array.from({ length: size }, () => Math.floor(Math.random() * 1000));
}

const testArray = generateRandomArray(1000);
console.log(`\nSorting array of ${testArray.length} random numbers...`);

console.time("Merge Sort");
const sorted = mergeSort([...testArray]);
console.timeEnd("Merge Sort");

console.log("First 10 elements of sorted array:", sorted.slice(0, 10));
console.log("Last 10 elements of sorted array:", sorted.slice(-10));

// Verify it's actually sorted
function isSorted(arr) {
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < arr[i - 1]) return false;
    }
    return true;
}

console.log("Is sorted correctly?", isSorted(sorted) ? "✓ YES" : "✗ NO");
