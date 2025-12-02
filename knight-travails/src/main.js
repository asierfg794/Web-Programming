import { displayKnightMoves } from './knight.js';
import { runTestCases, createBoardVisualization } from './utils.js';

// Test cases from the assignment
const testCases = [
  {
    start: [0, 0],
    end: [1, 2],
    description: "Simple 1-move example"
  },
  {
    start: [0, 0],
    end: [3, 3],
    description: "Multiple shortest paths example"
  },
  {
    start: [3, 3],
    end: [0, 0],
    description: "Reverse of previous"
  },
  {
    start: [0, 0],
    end: [7, 7],
    description: "Cross-board journey"
  },
  {
    start: [3, 3],
    end: [4, 3],
    description: "Example from assignment"
  }
];

// Additional edge cases
const edgeCases = [
  {
    start: [0, 0],
    end: [0, 0],
    description: "Same start and end"
  },
  {
    start: [7, 7],
    end: [0, 0],
    description: "Opposite corners"
  },
  {
    start: [1, 7],
    end: [7, 1],
    description: "Edge to edge"
  }
];

function runAllTests() {
  console.log('%c♞ KNIGHT\'S TRAVAILS - THE ODIN PROJECT', 
    'color: #4a148c; font-size: 20px; font-weight: bold;');
  console.log('%cFinding shortest paths for knight movement using BFS', 
    'color: #6a1b9a; font-size: 14px;');
  console.log('='.repeat(60));
  
  // Run main test cases
  console.log('\n%c📋 MAIN TEST CASES', 'color: #1565c0; font-size: 16px; font-weight: bold;');
  runTestCases(testCases);
  
  // Run edge cases
  console.log('\n%c⚠️  EDGE CASES', 'color: #ff8f00; font-size: 16px; font-weight: bold;');
  runTestCases(edgeCases);
  
  // Run a random test
  console.log('\n%c🎲 RANDOM TEST', 'color: #2e7d32; font-size: 16px; font-weight: bold;');
  const randomStart = [
    Math.floor(Math.random() * 8),
    Math.floor(Math.random() * 8)
  ];
  const randomEnd = [
    Math.floor(Math.random() * 8),
    Math.floor(Math.random() * 8)
  ];
  
  console.log(`Random positions: ${randomStart} → ${randomEnd}`);
  const path = displayKnightMoves(randomStart, randomEnd);
  
  // Create visual board in HTML if path exists
  if (path && window.document) {
    const output = document.getElementById('output');
    if (output) {
      output.innerHTML = `
        <div class="test-case">
          <h3>Random Test Visualization</h3>
          <p>Path from [${randomStart}] to [${randomEnd}]</p>
      `;
      
      const board = createBoardVisualization(path);
      output.querySelector('.test-case').appendChild(board);
      
      const resultDiv = document.createElement('div');
      resultDiv.className = 'result';
      resultDiv.textContent = `Path (${path.length - 1} moves):\n${path.map(p => `  [${p}]`).join('\n')}`;
      output.querySelector('.test-case').appendChild(resultDiv);
    }
  }
  
  // Demonstrate the function can be called directly
  console.log('\n%c🔧 DIRECT FUNCTION USAGE', 'color: #5d4037; font-size: 16px; font-weight: bold;');
  console.log('You can call knightMoves() directly:');
  console.log('knightMoves([0,0], [1,2]) returns:');
  console.log(displayKnightMoves([0,0], [1,2]));
  
  console.log('\n%c✅ ALL TESTS COMPLETED', 'color: #4caf50; font-size: 16px; font-weight: bold;');
  console.log('The knight can reach any square from any other square!');
}

// Run when page loads
if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', runAllTests);
  
  // Make functions available globally for testing in console
  window.knightMoves = displayKnightMoves;
  window.runTests = runAllTests;
}

// For Node.js environment
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { displayKnightMoves, runAllTests };
}
