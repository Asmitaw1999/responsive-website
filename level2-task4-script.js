// Get references to the button and color display elements
const colorButton = document.getElementById('colorButton');
const colorDisplay = document.getElementById('colorDisplay');

// Function to generate a random color in hex format
function generateRandomColor() {
    // Generate random values for red, green, and blue (0-255)
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    
    // Convert to hex format
    const hexColor = '#' + 
        r.toString(16).padStart(2, '0') + 
        g.toString(16).padStart(2, '0') + 
        b.toString(16).padStart(2, '0');
    
    return hexColor;
}

// Function to determine if a color is light or dark
function isLightColor(hexColor) {
    // Convert hex to RGB
    const r = parseInt(hexColor.substr(1, 2), 16);
    const g = parseInt(hexColor.substr(3, 2), 16);
    const b = parseInt(hexColor.substr(5, 2), 16);
    
    // Calculate luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    
    return luminance > 0.5;
}

// Function to change the background color
function changeBackgroundColor() {
    // Generate a random color
    const newColor = generateRandomColor();
    
    // Change the body background color
    document.body.style.backgroundColor = newColor;
    
    // Update the color display text
    colorDisplay.textContent = newColor.toUpperCase();
    
    // Change text color based on background brightness
    if (isLightColor(newColor)) {
        document.body.style.color = '#333';
    } else {
        document.body.style.color = '#fff';
    }
    
    // Add a pulse animation to the button
    colorButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        colorButton.style.transform = 'scale(1)';
    }, 100);
    
    // Log the color change to console
    console.log(`Background color changed to: ${newColor}`);
}

// Add click event listener to the button
colorButton.addEventListener('click', changeBackgroundColor);

// Optional: Add keyboard support (press Enter or Space when button is focused)
colorButton.addEventListener('keypress', function(event) {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        changeBackgroundColor();
    }
});

// Optional: Display a welcome message in the console
console.log('Interactive Button Demo Loaded!');
console.log('Click the button to change the background color.');

// Add some fun effects
let clickCount = 0;

colorButton.addEventListener('click', function() {
    clickCount++;
    
    if (clickCount === 10) {
        alert('🎉 Wow! You\'ve clicked 10 times! You\'re really enjoying this!');
    } else if (clickCount === 25) {
        alert('🌟 Amazing! 25 clicks! You\'re a clicking champion!');
    } else if (clickCount === 50) {
        alert('🏆 Incredible! 50 clicks! You deserve a medal!');
    }
});
