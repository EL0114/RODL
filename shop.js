function logout() {
    window.location.href = "RODL.html";
}

const shopData = {
    "Human": [
        { name: "Sword of Valor", img: "https://via.placeholder.com/100?text=Sword", desc: "Attack +100", price: "$40" },
        { name: "Knight Armor", img: "https://via.placeholder.com/100?text=Armor", desc: "Defense +150", price: "$40" },
        { name: "Hunter Bow", img: "https://via.placeholder.com/100?text=Bow", desc: "Range +20", price: "$30" },
        { name: "Steel Helmet", img: "https://via.placeholder.com/100?text=Helmet", desc: "Defense +150", price: "$40" }
    ],
    "Akhan": [
        { name: "Akhan Claw", img: "https://via.placeholder.com/100?text=Claw", desc: "Attack +112", price: "$110" },
        { name: "Akhan Hide", img: "https://via.placeholder.com/100?text=Hide", desc: "Defense +150", price: "$90" },
        { name: "Akhan Amulet", img: "https://via.placeholder.com/100?text=Amulet", desc: "Magic Resist +100", price: "$150" }
    ],
    "Functions": [
        { name: "Teleport Scroll", img: "https://via.placeholder.com/100?text=Teleport", desc: "Teleport to any town", price: "$50" },
        { name: "Inventory Expansion", img: "https://via.placeholder.com/100?text=Bag", desc: "Increase bag slots by 10", price: "$300" },
        { name: "Rename Card", img: "https://via.placeholder.com/100?text=Rename", desc: "Change your character name", price: "$500" }
    ],
    "Potions": [
        { name: "Health Potion", img: "https://via.placeholder.com/100?text=HP", desc: "Restore 50 HP", price: "30 Gold" },
        { name: "Mana Potion", img: "https://via.placeholder.com/100?text=MP", desc: "Restore 30 MP", price: "25 Gold" },
        { name: "Stamina Potion", img: "https://via.placeholder.com/100?text=Stamina", desc: "Restore 20 Stamina", price: "20 Gold" }
    ],
    "Skill Books": [
        { name: "Fireball Book", img: "https://via.placeholder.com/100?text=Fireball", desc: "Unlock Fireball skill", price: "200 Gold" },
        { name: "Heal Book", img: "https://via.placeholder.com/100?text=Heal", desc: "Unlock Heal skill", price: "180 Gold" },
        { name: "Stealth Book", img: "https://via.placeholder.com/100?text=Stealth", desc: "Unlock Stealth skill", price: "220 Gold" }
    ],
    "Donation Items": [
        { name: "VIP Pass (30 Days)", img: "https://via.placeholder.com/100?text=VIP", desc: "VIP status for 30 days", price: "$9.99" },
        { name: "Costume Box", img: "https://via.placeholder.com/100?text=Costume", desc: "Random costume", price: "$4.99" },
        { name: "Mount: Golden Griffin", img: "https://via.placeholder.com/100?text=Griffin", desc: "Exclusive mount", price: "$14.99" }
    ]
};

/**
 * Renders shop items for a given tab into the #shopItems container.
 * @param {string} tab - The name of the tab to render items for (e.g., "Human", "Akhan").
 */
function renderShopItems(tab) {
    const items = shopData[tab] || [];
    const container = document.getElementById('shopItems');
    // Clear previous items before rendering new ones
    container.innerHTML = '';
    // Map items to HTML string and join them
    container.innerHTML = items.map(item => `
        <div class="shop-item">
            <img src="${item.img}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
            <button>Buy - ${item.price}</button>
        </div>
    `).join('');
}

// Event listener for tab clicks
document.querySelectorAll('.shop-tab').forEach(tab => {
    tab.onclick = function() {
        // Remove 'active' class from all tabs
        document.querySelectorAll('.shop-tab').forEach(t => t.classList.remove('active'));
        // Add 'active' class to the clicked tab
        this.classList.add('active');

        // Get references to the main content containers
        const shopItemsContainer = document.getElementById('shopItems');
        const drawingGameContainer = document.getElementById('DrawingGame');

        // Hide both content containers initially
        shopItemsContainer.style.display = 'none';
        drawingGameContainer.style.display = 'none';

        // Check which tab was clicked and display the corresponding content
        if (this.dataset.tab === 'DrawingGame') {
            drawingGameContainer.style.display = 'block'; // Drawing Game is block-based content
            shopItemsContainer.innerHTML = ''; // Clear shop items when switching to Drawing Game
        } else {
            shopItemsContainer.style.display = 'flex'; // IMPORTANT: Set to flex for shop items
            renderShopItems(this.dataset.tab);
        }
    };
});

// Initial setup when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Render the initial tab (Human)
    renderShopItems('Human');
    // Ensure shopItems container is visible as flex on initial load
    document.getElementById('shopItems').style.display = 'flex';
    // Ensure DrawingGame is hidden initially
    document.getElementById('DrawingGame').style.display = 'none';

    // Initialize point counter display
    updatePointCounter();

    // === Drawing Game Logic Initialization ===
    const chestImage = document.getElementById('chestImage');
    if (chestImage) {
        chestImage.src = 'images/close chest.jpg'; // Ensure closed chest image is shown initially
        chestImage.addEventListener('click', function(event) {
            console.log('Chest image clicked. userPoints:', userPoints, 'chestCost:', chestCost); // Debugging line
            // Stop propagation to prevent document click from immediately closing chest
            event.stopPropagation();
            if (userPoints >= chestCost) {
                console.log('Enough points. Calling startTreasureGame()...'); // Debugging line
                startTreasureGame(); // Call startTreasureGame which handles opening and rewards
            } else {
                console.log('Not enough points (click listener).'); // Debugging line
                // Use a custom message box instead of alert()
                displayMessageBox('Not enough points to open the chest!', 'error');
                resetChest();
                const rewardResult = document.getElementById('rewardResult');
                if (rewardResult) rewardResult.innerHTML = "";
            }
        });
    }
});


// === Drawing Game Logic ===
let userPoints = 100000; // Set your starting points here (matching your HTML example)
const chestCost = 200;
let chestTimeout = null;

/**
 * Updates the displayed point counter on the page.
 */
function updatePointCounter() {
    const counter = document.getElementById('pointCounter');
    if (counter) counter.textContent = `Points: ${userPoints}`;
}

// Rarity table for the treasure game rewards
const rarities = [
    { tier: 'SSS', chance: 0.1 },
    { tier: 'SS', chance: 0.4 },
    { tier: 'S', chance: 1 },
    { tier: 'A', chance: 3 },
    { tier: 'B', chance: 5 },
    { tier: 'C', chance: 8 },
    { tier: 'D', chance: 12 },
    { tier: 'E', chance: 15 },
    { tier: 'F', chance: 55.5 }
];

/**
 * Gets a random reward tier based on defined rarity chances.
 * @returns {string} The tier of the reward (e.g., 'SSS', 'A', 'F').
 */
function getRandomReward() {
    const roll = Math.random() * 100;
    let cumulative = 0;
    for (const r of rarities) {
        cumulative += r.chance;
        if (roll <= cumulative) return r.tier;
    }
    return 'F'; // Fallback in case something goes wrong
}

/**
 * Displays a custom message box instead of using alert().
 * @param {string} message - The message to display.
 * @param {string} type - 'success' or 'error' to apply relevant styling.
 */
function displayMessageBox(message, type) {
    let messageBox = document.getElementById('messageBox');
    if (!messageBox) {
        messageBox = document.createElement('div');
        messageBox.id = 'messageBox';
        messageBox.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            padding: 15px 30px;
            border-radius: 8px;
            font-weight: bold;
            color: white;
            z-index: 1001;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            opacity: 0;
            transition: opacity 0.5s ease-in-out;
        `;
        document.body.appendChild(messageBox);
    }

    messageBox.textContent = message;
    if (type === 'success') {
        messageBox.style.backgroundColor = '#28a745'; // Green
    } else if (type === 'error') {
        messageBox.style.backgroundColor = '#dc3545'; // Red
    } else {
        messageBox.style.backgroundColor = '#007bff'; // Blue (default)
    }

    messageBox.style.opacity = 1;

    setTimeout(() => {
        messageBox.style.opacity = 0;
    }, 3000); // Message disappears after 3 seconds
}

/**
 * Shows the open chest image and sets a timeout to reset it.
 * Also attaches a click listener to the document to reset the chest if clicked outside.
 */
function showOpenChest() {
    const chestImage = document.getElementById('chestImage');
    if (chestImage) chestImage.src = 'images/open chest.jpg';

    clearTimeout(chestTimeout); // Clear any existing timeout
    chestTimeout = setTimeout(resetChest, 5000); // Reset chest after 5 seconds

    // Add listener to close chest on external clicks (ensure it's not duplicated)
    document.removeEventListener('click', handleDocumentClick); // Remove first to prevent duplicates
    document.addEventListener('click', handleDocumentClick);
}

/**
 * Resets the chest image to its closed state and clears the timeout/listeners.
 */
function resetChest() {
    const chestImage = document.getElementById('chestImage');
    if (chestImage) chestImage.src = 'images/close chest.jpg';

    document.removeEventListener('click', handleDocumentClick);
    clearTimeout(chestTimeout);
}

/**
 * Handles clicks on the document to reset the chest, unless the click is on the chest itself.
 * @param {Event} event - The click event object.
 */
function handleDocumentClick(event) {
    if (event.target.id === 'chestImage') return; // Do nothing if the chest itself was clicked
    resetChest();
}

/**
 * Starts the treasure game: deducts points, shows open chest, and displays a reward.
 */
function startTreasureGame() {
    const rewardResult = document.getElementById('rewardResult');

    console.log('Inside startTreasureGame. userPoints:', userPoints, 'chestCost:', chestCost); // Debugging line

    // IMPORTANT: Point check for robustness
    if (userPoints < chestCost) {
        console.log('Not enough points (startTreasureGame check).'); // Debugging line
        displayMessageBox('Not enough points to play this game!', 'error');
        resetChest(); // Ensure chest is reset if insufficient points
        if (rewardResult) rewardResult.innerHTML = ""; // Clear any previous reward message
        return; // Exit the function if not enough points
    }

    // Deduct points only if the check passes
    userPoints -= chestCost;
    updatePointCounter();
    console.log('Points after deduction:', userPoints); // Debugging line

    showOpenChest();

    const reward = getRandomReward();

    setTimeout(() => {
        if (rewardResult) {
            rewardResult.innerHTML = `You got: <span class="reward-${reward}">${reward} Item!</span>`;
        }
        resetChest(); // Ensure chest resets after reward is shown
    }, 1000); // Show reward after 1 second, then reset chest
}
