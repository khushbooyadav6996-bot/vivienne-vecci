let currentIndex = 0;
let text = '';
let speed = 50;

// Listen for typewriter text from main process
window.electronAPI.onTypewriterText((incomingText, options) => {
  text = incomingText;
  speed = options.speed || 50;
  currentIndex = 0;
  
  const typewriterElement = document.getElementById('typewriterText');
  typewriterElement.textContent = ''; // Clear previous text
  
  typeText();
});

function typeText() {
  const typewriterElement = document.getElementById('typewriterText');
  
  if (currentIndex < text.length) {
    typewriterElement.textContent += text[currentIndex];
    currentIndex++;
    setTimeout(typeText, speed);
  }
}

document.getElementById('closeBtn').addEventListener('click', () => {
  window.close();
});
