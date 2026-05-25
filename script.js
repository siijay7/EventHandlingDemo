// --------------------------
// Step 4.1: Access DOM Elements
// --------------------------
const demoBtn = document.getElementById('demoBtn');
const textInput = document.getElementById('textInput');
const selectOption = document.getElementById('selectOption');
const demoForm = document.getElementById('demoForm');
const formInput = document.getElementById('formInput');
const keyInput = document.getElementById('keyInput');
const keyDisplay = document.getElementById('keyDisplay');
const mouseArea = document.getElementById('mouseArea');
const outputArea = document.getElementById('outputArea');

// Helper function to update output
function updateOutput(message) {
    outputArea.innerHTML += `<p>${message}</p>`;
}

// --------------------------
// Step 4.2: Click Event
// --------------------------
demoBtn.addEventListener('click', () => {
    updateOutput('✅ Button was clicked!');
});

// --------------------------
// Step 4.3: Input & Change Events
// --------------------------
textInput.addEventListener('input', (e) => {
    updateOutput(`⌨️ Input event: ${e.target.value}`);
});

selectOption.addEventListener('change', (e) => {
    updateOutput(`🔄 Selection changed to: ${e.target.value}`);
});

// --------------------------
// Step 4.4: Submit Event
// --------------------------
demoForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload
    const name = formInput.value.trim();
    if (name) {
        updateOutput(`📝 Form submitted! Name: ${name}`);
        formInput.value = ''; // Clear input
    }
});

// --------------------------
// Step 4.5: Keyup Event
// --------------------------
keyInput.addEventListener('keyup', (e) => {
    keyDisplay.textContent = e.key;
    updateOutput(`🔤 Key released: ${e.key}`);
});

// --------------------------
// Step 4.6: Mouseover & Mouseout Events
// --------------------------
mouseArea.addEventListener('mouseover', () => {
    mouseArea.style.backgroundColor = '#d1e7dd';
    mouseArea.style.borderColor = '#0f5132';
    updateOutput('🖱️ Mouse entered the area');
});

mouseArea.addEventListener('mouseout', () => {
    mouseArea.style.backgroundColor = '#f8f9fa';
    mouseArea.style.borderColor = '#dee2e6';
    updateOutput('🖱️ Mouse left the area');
});

// --------------------------
// Step 4.7: Focus & Blur Events
// --------------------------
const allInputs = document.querySelectorAll('input, select');
allInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.classList.add('input-highlight');
        updateOutput('✨ Input field focused');
    });

    input.addEventListener('blur', () => {
        input.classList.remove('input-highlight');
        updateOutput('👁️‍🗨️ Input field lost focus');
    });
});