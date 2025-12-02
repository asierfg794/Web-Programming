// Global variables
let currentGridSize = 16;
let currentMode = 'classic'; // classic, rainbow, darken, eraser
const container = document.getElementById('container');
const gridSizeDisplay = document.getElementById('grid-size');

// Mode buttons
const classicBtn = document.getElementById('classic-btn');
const rainbowBtn = document.getElementById('rainbow-btn');
const darkenBtn = document.getElementById('darken-btn');
const eraserBtn = document.getElementById('eraser-btn');

// Control buttons
const resetBtn = document.getElementById('reset-btn');
const clearBtn = document.getElementById('clear-btn');

// Initialize the grid on page load
createGrid(currentGridSize);

// Event listeners for mode buttons
classicBtn.addEventListener('click', () => setMode('classic'));
rainbowBtn.addEventListener('click', () => setMode('rainbow'));
darkenBtn.addEventListener('click', () => setMode('darken'));
eraserBtn.addEventListener('click', () => setMode('eraser'));

// Event listeners for control buttons
resetBtn.addEventListener('click', resetGrid);
clearBtn.addEventListener('click', clearGrid);

// Function to create the grid
function createGrid(size) {
    // Clear existing grid
    container.innerHTML = '';
    
    // Calculate the size of each square
    const containerSize = container.clientWidth;
    const squareSize = containerSize / size;
    
    // Create grid squares
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');
        
        // Set the size of each square
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        
        // Add event listeners for drawing
        square.addEventListener('mouseenter', handleMouseEnter);
        square.addEventListener('mousedown', handleMouseEnter);
        
        // Initialize opacity for darken mode
        square.dataset.interactions = '0';
        
        container.appendChild(square);
    }
    
    // Update display
    gridSizeDisplay.textContent = `Grid: ${size} x ${size}`;
    currentGridSize = size;
}

// Function to handle mouse enter event
function handleMouseEnter(e) {
    // Only draw if mouse button is pressed or on initial click
    if (e.type === 'mousedown' || e.buttons === 1) {
        applyColor(e.target);
    }
}

// Function to apply color based on current mode
function applyColor(square) {
    switch (currentMode) {
        case 'classic':
            square.style.backgroundColor = '#333';
            square.style.opacity = '1';
            break;
            
        case 'rainbow':
            const randomColor = getRandomRGB();
            square.style.backgroundColor = randomColor;
            square.style.opacity = '1';
            break;
            
        case 'darken':
            let interactions = parseInt(square.dataset.interactions);
            interactions++;
            square.dataset.interactions = interactions;
            
            // Darken by 10% each interaction (max 10 interactions = 100% opacity)
            const opacity = Math.min(interactions * 0.1, 1);
            square.style.backgroundColor = '#333';
            square.style.opacity = opacity;
            break;
            
        case 'eraser':
            square.style.backgroundColor = 'white';
            square.style.opacity = '1';
            square.dataset.interactions = '0';
            break;
    }
}

// Function to generate random RGB color
function getRandomRGB() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

// Function to set drawing mode
function setMode(mode) {
    currentMode = mode;
    
    // Update button active states
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    switch (mode) {
        case 'classic':
            classicBtn.classList.add('active');
            break;
        case 'rainbow':
            rainbowBtn.classList.add('active');
            break;
        case 'darken':
            darkenBtn.classList.add('active');
            break;
        case 'eraser':
            eraserBtn.classList.add('active');
            break;
    }
}

// Function to reset grid with new size
function resetGrid() {
    let newSize = prompt('Enter grid size (max 100):', currentGridSize);
    
    // Validate input
    if (newSize === null) return; // User cancelled
    
    newSize = parseInt(newSize);
    
    if (isNaN(newSize)) {
        alert('Please enter a valid number!');
        return;
    }
    
    if (newSize < 1 || newSize > 100) {
        alert('Please enter a number between 1 and 100!');
        return;
    }
    
    createGrid(newSize);
}

// Function to clear the grid without changing size
function clearGrid() {
    const squares = document.querySelectorAll('.grid-square');
    squares.forEach(square => {
        square.style.backgroundColor = 'white';
        square.style.opacity = '1';
        square.dataset.interactions = '0';
    });
}

// Prevent dragging from interfering with drawing
container.addEventListener('dragstart', (e) => {
    e.preventDefault();
});

// Optional: Allow drawing while holding mouse button
let isMouseDown = false;

document.body.addEventListener('mousedown', () => {
    isMouseDown = true;
});

document.body.addEventListener('mouseup', () => {
    isMouseDown = false;
});

// Log to confirm script is loaded
console.log('Etch-a-Sketch initialized!');
console.log(`Initial grid: ${currentGridSize}x${currentGridSize}`);
