// DOM Elements
const nameInput = document.getElementById('nameInput');
const greetBtn = document.getElementById('greetBtn');
const greetingDisplay = document.getElementById('greetingDisplay');
const animationContainer = document.getElementById('animationContainer');

// Animation state management
let isAnimating = false;
let currentAnimationTimeout = null;

// Animation colors palette
const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', 
    '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
    '#BB8FCE', '#85C1E9', '#F1948A', '#82E0AA'
];

// Clear all animations
function clearAnimations() {
    animationContainer.innerHTML = '';
    if (currentAnimationTimeout) {
        clearTimeout(currentAnimationTimeout);
        currentAnimationTimeout = null;
    }
    isAnimating = false;
}

// Animation 1: Confetti Rain
function triggerConfetti() {
    clearAnimations();
    isAnimating = true;
    
    const confettiCount = 150;
    const shapes = ['square', 'rectangle', 'circle'];
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            const color = colors[Math.floor(Math.random() * colors.length)];
            const size = Math.random() * 10 + 5;
            const left = Math.random() * 100;
            const duration = Math.random() * 2 + 2;
            const delay = Math.random() * 0.5;
            
            confetti.style.left = `${left}%`;
            confetti.style.top = '-20px';
            confetti.style.backgroundColor = color;
            confetti.style.width = shape === 'rectangle' ? `${size * 0.5}px` : `${size}px`;
            confetti.style.height = `${size}px`;
            confetti.style.borderRadius = shape === 'circle' ? '50%' : '2px';
            confetti.style.animationDuration = `${duration}s`;
            confetti.style.animationDelay = `${delay}s`;
            
            animationContainer.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, (duration + delay) * 1000);
        }, i * 20);
    }
    
    currentAnimationTimeout = setTimeout(() => {
        clearAnimations();
    }, 5000);
}

// Animation 2: Party Popper Effect
function triggerPartyPopper() {
    clearAnimations();
    isAnimating = true;
    
    const popperPositions = [
        { x: 0, y: window.innerHeight, angle: -45 },
        { x: window.innerWidth, y: window.innerHeight, angle: -135 },
        { x: window.innerWidth / 2, y: window.innerHeight, angle: -90 }
    ];
    
    popperPositions.forEach((pos, popperIndex) => {
        setTimeout(() => {
            const particleCount = 40;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'party-particle';
                
                const color = colors[Math.floor(Math.random() * colors.length)];
                const size = Math.random() * 12 + 6;
                const angle = (pos.angle + (Math.random() * 60 - 30)) * (Math.PI / 180);
                const velocity = Math.random() * 400 + 300;
                const tx = Math.cos(angle) * velocity;
                const ty = Math.sin(angle) * velocity;
                const duration = Math.random() * 1 + 1.5;
                
                particle.style.left = `${pos.x}px`;
                particle.style.top = `${pos.y}px`;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.backgroundColor = color;
                particle.style.setProperty('--tx', `${tx}px`);
                particle.style.setProperty('--ty', `${ty}px`);
                particle.style.animationDuration = `${duration}s`;
                
                animationContainer.appendChild(particle);
                
                setTimeout(() => {
                    particle.remove();
                }, duration * 1000);
            }
        }, popperIndex * 200);
    });
    
    currentAnimationTimeout = setTimeout(() => {
        clearAnimations();
    }, 4000);
}

// Animation 3: Glowing Burst Effect
function triggerGlowingBurst() {
    clearAnimations();
    isAnimating = true;
    
    const burstCount = 8;
    const positions = [];
    
    for (let i = 0; i < burstCount; i++) {
        positions.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight
        });
    }
    
    positions.forEach((pos, index) => {
        setTimeout(() => {
            const circleCount = 4;
            
            for (let i = 0; i < circleCount; i++) {
                setTimeout(() => {
                    const circle = document.createElement('div');
                    circle.className = 'glow-circle';
                    
                    const color = colors[Math.floor(Math.random() * colors.length)];
                    const maxSize = Math.random() * 300 + 200;
                    const duration = Math.random() * 1 + 1;
                    
                    circle.style.left = `${pos.x}px`;
                    circle.style.top = `${pos.y}px`;
                    circle.style.width = `${maxSize}px`;
                    circle.style.height = `${maxSize}px`;
                    circle.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
                    circle.style.animationDuration = `${duration}s`;
                    
                    animationContainer.appendChild(circle);
                    
                    setTimeout(() => {
                        circle.remove();
                    }, duration * 1000);
                }, i * 150);
            }
        }, index * 250);
    });
    
    currentAnimationTimeout = setTimeout(() => {
        clearAnimations();
    }, 4500);
}

// Array of animation functions
const animations = [
    { name: 'confetti', fn: triggerConfetti },
    { name: 'partyPopper', fn: triggerPartyPopper },
    { name: 'glowingBurst', fn: triggerGlowingBurst }
];

// Track last animation to avoid immediate repeats (optional enhancement)
let lastAnimationIndex = -1;

// Randomly select and trigger one animation
function triggerRandomAnimation() {
    // Clear any existing animation first
    clearAnimations();
    
    // Select random animation (different from last if possible)
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * animations.length);
    } while (animations.length > 1 && randomIndex === lastAnimationIndex);
    
    lastAnimationIndex = randomIndex;
    
    // Trigger the selected animation
    console.log(`Triggering animation: ${animations[randomIndex].name}`);
    animations[randomIndex].fn();
}

// Display greeting message
function displayGreeting(name) {
    const displayName = name.trim() || 'Friend';
    greetingDisplay.innerHTML = `
        <p class="greeting-text">
            Hello, <span class="name">${displayName}</span>!
        </p>
    `;
}

// Handle greet button click
function handleGreet() {
    const name = nameInput.value;
    displayGreeting(name);
    triggerRandomAnimation();
}

// Event Listeners
greetBtn.addEventListener('click', handleGreet);

// Allow Enter key to trigger greeting
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleGreet();
    }
});

// Focus on input when page loads
window.addEventListener('load', () => {
    nameInput.focus();
});
