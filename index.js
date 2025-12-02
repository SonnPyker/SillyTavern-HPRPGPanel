/**
 * Harry Potter RPG Panel Extension for SillyTavern
 * 
 * Displays an interactive RPG-style status panel for Harry Potter World roleplay,
 * showing character stats (House, Year, Health, Magic, Location) and quick action buttons.
 * 
 * @author Harry Potter World
 * @version 1.0.0
 * @license MIT
 */

const MODULE_NAME = 'hp-rpg-panel';

// Default HP variables
const HP_VARS = {
    hp_house: 'Unknown',
    hp_year: '1',
    hp_health: 100,
    hp_magic: 100,
    hp_location: 'Great Hall',
    hp_patronus: ''
};

/**
 * Get a variable from chat metadata using SillyTavern's context API
 * @param {string} key - Variable key
 * @returns {*} Variable value or default
 */
function getHPVar(key) {
    try {
        const context = SillyTavern.getContext();
        const vars = context.chatMetadata?.variables || {};
        return vars[key] ?? HP_VARS[key];
    } catch (e) {
        console.warn(`[${MODULE_NAME}] Could not get variable ${key}:`, e);
        return HP_VARS[key];
    }
}

/**
 * Get house CSS class from house name
 * @param {string} house - House name
 * @returns {string} CSS class
 */
function getHouseClass(house) {
    const h = String(house).toLowerCase();
    if (h.includes('gryffindor')) return 'gryffindor';
    if (h.includes('slytherin')) return 'slytherin';
    if (h.includes('ravenclaw')) return 'ravenclaw';
    if (h.includes('hufflepuff')) return 'hufflepuff';
    return '';
}

/**
 * Create the RPG panel HTML
 * @returns {string} HTML string
 */
function createPanelHTML() {
    const house = getHPVar('hp_house');
    const year = getHPVar('hp_year');
    const health = parseInt(getHPVar('hp_health')) || 0;
    const magic = parseInt(getHPVar('hp_magic')) || 0;
    const location = getHPVar('hp_location');
    const patronus = getHPVar('hp_patronus');
    const houseClass = getHouseClass(house);

    return `
    <div id="hp-rpg-panel" class="draggable">
        <div class="hp-panel-header" id="hp-rpg-panel-header">
            <div class="hp-panel-title">⚡ HP World</div>
            <div class="hp-panel-controls">
                <button class="hp-panel-btn" id="hp-panel-refresh" title="Refresh">🔄</button>
                <button class="hp-panel-btn" id="hp-panel-minimize" title="Minimize">−</button>
                <button class="hp-panel-btn" id="hp-panel-close" title="Close">✕</button>
            </div>
        </div>
        <div class="hp-panel-content">
            <div class="hp-house-badge ${houseClass}">
                🏠 ${house} - Year ${year}
            </div>
            
            <div class="hp-progress-container">
                <div class="hp-progress-label">
                    <span>❤️ Health</span>
                    <span>${health}/100</span>
                </div>
                <div class="hp-progress-bar">
                    <div class="hp-progress-fill health" style="width: ${Math.min(health, 100)}%"></div>
                </div>
            </div>
            
            <div class="hp-progress-container">
                <div class="hp-progress-label">
                    <span>✨ Magic</span>
                    <span>${magic}/100</span>
                </div>
                <div class="hp-progress-bar">
                    <div class="hp-progress-fill magic" style="width: ${Math.min(magic, 100)}%"></div>
                </div>
            </div>
            
            ${patronus ? `<div class="hp-stat-row"><span class="hp-stat-icon">🦌</span><span class="hp-stat-label">Patronus:</span><span class="hp-stat-value">${patronus}</span></div>` : ''}
            
            <div class="hp-location">
                <div class="hp-location-icon">📍</div>
                <div class="hp-location-name">${location}</div>
            </div>
        </div>
        <div class="hp-panel-actions">
            <button class="hp-action-btn" data-action="spell" title="Cast a random spell"><span>⚡</span><span>Spell</span></button>
            <button class="hp-action-btn" data-action="travel" title="Travel to a location"><span>🏰</span><span>Travel</span></button>
            <button class="hp-action-btn" data-action="roll" title="Roll a d20"><span>🎲</span><span>Roll</span></button>
            <button class="hp-action-btn" data-action="status" title="Show status"><span>📊</span><span>Status</span></button>
            <button class="hp-action-btn" data-action="duel" title="Start a duel"><span>⚔️</span><span>Duel</span></button>
            <button class="hp-action-btn" data-action="rest" title="Rest and recover"><span>💤</span><span>Rest</span></button>
            <button class="hp-action-btn" data-action="heal" title="Use healing potion"><span>🧪</span><span>Heal</span></button>
            <button class="hp-action-btn" data-action="patronus" title="Cast Patronus"><span>🦌</span><span>Patronus</span></button>
        </div>
    </div>`;
}

/**
 * Execute a Quick Reply action via STScript
 * @param {string} action - Action name
 */
async function executeAction(action) {
    const { executeSlashCommands } = SillyTavern.getContext();
    
    const commands = {
        spell: '/setvar key=hp_spell value={{random::Lumos::Expelliarmus::Stupefy::Protego::Accio::Reducto}} | /echo Casting: {{getvar::hp_spell}}! | /send *raises wand* "{{getvar::hp_spell}}!"',
        travel: '/buttons labels=["Great Hall","Library","Common Room","Quidditch Pitch","Hogsmeade"] Where? | /setvar key=hp_location | /echo Traveling to {{getvar::hp_location}}...',
        roll: '/roll 1d20 | /setvar key=hp_roll | /echo Roll result: {{getvar::hp_roll}}',
        status: '/echo 🏠 {{getvar::hp_house}} | Year {{getvar::hp_year}} | ❤️ {{getvar::hp_health}} | ✨ {{getvar::hp_magic}} | 📍 {{getvar::hp_location}}',
        duel: '/roll 1d20 | /setvar key=hp_attack | /echo Attack roll: {{getvar::hp_attack}}',
        rest: '/addvar key=hp_health value=25 | /addvar key=hp_magic value=25 | /echo Rested! Stats recovered.',
        heal: '/addvar key=hp_magic value=-10 | /addvar key=hp_health value=30 | /echo Potion used!',
        patronus: '/setvar key=hp_patronus value={{random::Stag::Doe::Otter::Phoenix::Wolf}} | /echo Your Patronus: {{getvar::hp_patronus}}!'
    };
    
    if (commands[action] && executeSlashCommands) {
        try {
            await executeSlashCommands(commands[action]);
            setTimeout(updatePanel, 300);
        } catch (e) {
            console.error(`[${MODULE_NAME}] Action failed:`, e);
        }
    }
}

/**
 * Update the panel with current values
 */
function updatePanel() {
    const existing = document.getElementById('hp-rpg-panel');
    if (existing) {
        const wasMinimized = existing.classList.contains('minimized');
        const rect = existing.getBoundingClientRect();
        existing.remove();
        showPanel();
        const newPanel = document.getElementById('hp-rpg-panel');
        if (newPanel) {
            newPanel.style.left = rect.left + 'px';
            newPanel.style.top = rect.top + 'px';
            newPanel.style.right = 'auto';
            if (wasMinimized) newPanel.classList.add('minimized');
        }
    }
}

/**
 * Show the RPG panel
 */
function showPanel() {
    if (document.getElementById('hp-rpg-panel')) return;

    const panelHtml = createPanelHTML();
    document.body.insertAdjacentHTML('beforeend', panelHtml);

    const panel = document.getElementById('hp-rpg-panel');

    // Make draggable using jQuery UI if available
    if (typeof jQuery !== 'undefined' && jQuery.fn.draggable) {
        jQuery(panel).draggable({ handle: '.hp-panel-header' });
    }

    // Event handlers
    panel.querySelector('#hp-panel-close').addEventListener('click', () => panel.remove());
    panel.querySelector('#hp-panel-minimize').addEventListener('click', () => panel.classList.toggle('minimized'));
    panel.querySelector('#hp-panel-refresh').addEventListener('click', updatePanel);

    // Action buttons
    panel.querySelectorAll('.hp-action-btn').forEach(btn => {
        btn.addEventListener('click', () => executeAction(btn.dataset.action));
    });
}

/**
 * Hide the RPG panel
 */
function hidePanel() {
    const panel = document.getElementById('hp-rpg-panel');
    if (panel) panel.remove();
}

/**
 * Toggle the RPG panel
 */
function togglePanel() {
    if (document.getElementById('hp-rpg-panel')) {
        hidePanel();
    } else {
        showPanel();
    }
}

/**
 * Initialize the extension
 */
(function init() {
    console.log(`[${MODULE_NAME}] Initializing Harry Potter RPG Panel...`);

    // Add toggle button to UI
    const toggleBtn = document.createElement('div');
    toggleBtn.id = 'hp-panel-toggle';
    toggleBtn.className = 'interactable';
    toggleBtn.innerHTML = '⚡';
    toggleBtn.title = 'Toggle HP RPG Panel';
    toggleBtn.style.cssText = 'position:fixed;bottom:80px;right:15px;width:40px;height:40px;background:#1a1a2e;border:2px solid #c9a227;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;cursor:pointer;z-index:9998;transition:transform 0.2s;';
    toggleBtn.addEventListener('click', togglePanel);
    toggleBtn.addEventListener('mouseenter', () => toggleBtn.style.transform = 'scale(1.1)');
    toggleBtn.addEventListener('mouseleave', () => toggleBtn.style.transform = 'scale(1)');
    document.body.appendChild(toggleBtn);

    // Listen for events if SillyTavern context is available
    try {
        const { eventSource, event_types } = SillyTavern.getContext();
        if (eventSource && event_types) {
            eventSource.on(event_types.CHAT_CHANGED, () => setTimeout(updatePanel, 500));
            eventSource.on(event_types.MESSAGE_RECEIVED, () => setTimeout(updatePanel, 100));
        }
    } catch (e) {
        console.warn(`[${MODULE_NAME}] Could not register event listeners:`, e);
    }

    // Register slash command
    try {
        const { registerSlashCommand } = SillyTavern.getContext();
        if (registerSlashCommand) {
            registerSlashCommand('hp-panel', (args) => {
                const action = String(args || 'toggle').toLowerCase().trim();
                if (action === 'show') showPanel();
                else if (action === 'hide') hidePanel();
                else if (action === 'refresh') updatePanel();
                else togglePanel();
                return '';
            }, [], 'Toggle the HP RPG Panel. Usage: /hp-panel [show|hide|toggle|refresh]', true, true);
        }
    } catch (e) {
        console.warn(`[${MODULE_NAME}] Could not register slash command:`, e);
    }

    console.log(`[${MODULE_NAME}] HP RPG Panel ready! Click ⚡ button or use /hp-panel command.`);
})();

