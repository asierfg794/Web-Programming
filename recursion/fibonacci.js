// Fibonacci using Iteration
function fibs(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const sequence = [0, 1];
    
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    
    return sequence;
}

// Fibonacci using Recursion
function fibsRec(n) {
    console.log("This was printed recursively");
    
    // Base cases
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];
    
    // Recursive case
    const previousSequence = fibsRec(n - 1);
    const nextNumber = previousSequence[previousSequence.length - 1] + 
                       previousSequence[previousSequence.length - 2];
    
    return [...previousSequence, nextNumber];
}

// Alternative recursive approach (more efficient helper function)
function fibsRecAlt(n) {
    // Helper function to build the sequence recursively
    function buildSequence(current, sequence) {
        console.log("This was printed recursively");
        
        if (current >= n) {
            return sequence;
        }
        
        if (sequence.length < 2) {
            return buildSequence(current + 1, [...sequence, current]);
        }
        
        const nextNumber = sequence[sequence.length - 1] + sequence[sequence.length - 2];
        return buildSequence(current + 1, [...sequence, nextNumber]);
    }
    
    if (n <= 0) return [];
    return buildSequence(0, []);
}

// Test Cases
console.log("=== ITERATIVE FIBONACCI ===");
console.log("fibs(8):", fibs(8));
console.log("fibs(1):", fibs(1));
console.log("fibs(2):", fibs(2));
console.log("fibs(10):", fibs(10));
console.log("fibs(0):", fibs(0));

console.log("\n=== RECURSIVE FIBONACCI ===");
console.log("fibsRec(8):");
const result = fibsRec(8);
console.log("Result:", result);

console.log("\n=== MORE TESTS ===");
console.log("fibsRec(1):", fibsRec(1));
console.log("\nfibsRec(5):", fibsRec(5));
console.log("\nfibsRec(10):", fibsRec(10));

console.log("\n=== ALTERNATIVE RECURSIVE APPROACH ===");
console.log("fibsRecAlt(8):");
console.log("Result:", fibsRecAlt(8));

// Verify both methods produce the same results
console.log("\n=== VERIFICATION ===");
for (let i = 0; i <= 10; i++) {
    const iterative = fibs(i);
    const recursive = fibsRec(i);
    const match = JSON.stringify(iterative) === JSON.stringify(recursive);
    console.log(`n=${i}: Match = ${match}`, match ? "✓" : "✗");
}
