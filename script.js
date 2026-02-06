// Get elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const celebration = document.getElementById('celebration');
const content = document.querySelector('.content');

// Track button's current offset position
let noBtnOffsetX = 0;
let noBtnOffsetY = 0;

// Function to move the No button away from cursor gradually
function moveNoButton(event) {
    const btnRect = noBtn.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    // Calculate distance from cursor to button center
    const distanceX = event.clientX - btnCenterX;
    const distanceY = event.clientY - btnCenterY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    // Define the safe zone radius (when to start moving)
    const safeZone = 250;

    // If cursor is within safe zone, move button away
    if (distance < safeZone && distance > 0) {
        // Calculate direction away from cursor (normalized)
        const directionX = -distanceX / distance;
        const directionY = -distanceY / distance;

        // Calculate movement amount based on proximity (closer = faster movement)
        const proximityFactor = (safeZone - distance) / safeZone;
        const moveAmount = 40 * proximityFactor; // Move up to 40px per frame

        // Update offset position
        noBtnOffsetX += directionX * moveAmount;
        noBtnOffsetY += directionY * moveAmount;

        // Check boundaries to keep button on screen
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const maxOffsetX = (viewportWidth - btnRect.width) / 2 - 50;
        const maxOffsetY = (viewportHeight - btnRect.height) / 2 - 50;

        // Clamp offsets to keep button visible
        noBtnOffsetX = Math.max(-maxOffsetX, Math.min(maxOffsetX, noBtnOffsetX));
        noBtnOffsetY = Math.max(-maxOffsetY, Math.min(maxOffsetY, noBtnOffsetY));

        // Apply transform
        noBtn.style.transform = `translate(${noBtnOffsetX}px, ${noBtnOffsetY}px)`;
    }
}

// Track mouse movement globally
document.addEventListener('mousemove', moveNoButton);

// Prevent clicking the No button (extra safety)
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    // Make it jump away when clicked
    noBtnOffsetX += (Math.random() - 0.5) * 200;
    noBtnOffsetY += (Math.random() - 0.5) * 200;
    noBtn.style.transform = `translate(${noBtnOffsetX}px, ${noBtnOffsetY}px) rotate(${Math.random() * 360}deg)`;
});

// Yes button click handler
yesBtn.addEventListener('click', () => {
    // Hide content
    content.style.opacity = '0';
    content.style.transform = 'scale(0.8)';

    setTimeout(() => {
        content.style.display = 'none';
        noBtn.style.display = 'none';

        // Show celebration
        celebration.classList.remove('hidden');

        // Create more hearts
        createFloatingHearts();
    }, 300);
});

// Function to create floating hearts animation
function createFloatingHearts() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = window.innerHeight + 'px';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.opacity = '0.8';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '999';
            heart.style.transition = 'all 3s ease-out';

            document.body.appendChild(heart);

            setTimeout(() => {
                heart.style.top = '-100px';
                heart.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
                heart.style.opacity = '0';
            }, 50);

            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 100);
    }
}

// Add smooth transition to content
content.style.transition = 'all 0.3s ease';
