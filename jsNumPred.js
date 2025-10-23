// Cache DOM elements
const screen = document.getElementById("screen");
const screen1 = document.getElementById("screen1");

// Generate random number between 1 and 100
let randomNumber = Math.floor(Math.random() * 100) + 1;

// Function to reveal the random number with animation
function myFunction1() {
  if (screen.value) return; // Prevent multiple clicks

  // Add animation class
  screen.style.animation = "none";
  setTimeout(() => {
    screen.style.animation = "numberReveal 0.8s ease";
    screen.value = randomNumber;
  }, 10);
}

// Function to predict the result
function myFunction2() {
  if (!screen.value) {
    alert("Please reveal the number first!");
    return;
  }

  if (screen1.value) return; // Prevent multiple clicks

  // Calculate the result
  const result = randomNumber / 2;

  // Add animation class
  screen1.style.animation = "none";
  setTimeout(() => {
    screen1.style.animation = "numberReveal 0.8s ease";
    screen1.value = result;

    // Clear the first screen
    setTimeout(() => {
      screen.value = "";
    }, 300);
  }, 10);
}

// Function to reset the game
function myFunction3() {
  // Generate new random number
  randomNumber = Math.floor(Math.random() * 100) + 1;

  // Clear both screens with animation
  screen.style.animation = "fadeOut 0.3s ease";
  screen1.style.animation = "fadeOut 0.3s ease";

  setTimeout(() => {
    screen.value = "";
    screen1.value = "";
    screen.style.animation = "";
    screen1.style.animation = "";
  }, 300);
}

// Add CSS animations dynamically
const style = document.createElement("style");
style.textContent = `
    @keyframes numberReveal {
        0% {
            transform: scale(0.8);
            opacity: 0;
        }
        50% {
            transform: scale(1.1);
        }
        100% {
            transform: scale(1);
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
