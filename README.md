# ⚡ Harry Potter RPG Panel for SillyTavern

A third-party extension for SillyTavern that adds an interactive RPG-style status panel for Harry Potter World roleplay.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![SillyTavern](https://img.shields.io/badge/SillyTavern-1.12.0%2B-green)
![License](https://img.shields.io/badge/license-MIT-yellow)

## ✨ Features

- **Floating RPG Panel** - Draggable status panel that stays on screen
- **Live Stats Display** - Shows House, Year, Health, Magic, Location
- **House-Colored Badges** - Visual styling based on your Hogwarts House
- **Quick Action Buttons** - Cast spells, travel, duel, and more with one click
- **Progress Bars** - Visual health and magic indicators
- **Keyboard Command** - Use `/hp-panel` to control the panel

## 📦 Installation

### Method 1: Via SillyTavern Extension Manager (Recommended)

1. Open SillyTavern
2. Go to **Extensions** (🧩 icon in top bar)
3. Click **Install Extension** button
4. Enter the Git URL:
   ```
   https://github.com/YourUsername/SillyTavern-HPRPGPanel
   ```
5. Click **Install**
6. Refresh the page when prompted

### Method 2: Manual Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/YourUsername/SillyTavern-HPRPGPanel
   ```

2. Copy the folder to SillyTavern's third-party extensions:
   ```bash
   cp -r SillyTavern-HPRPGPanel /path/to/SillyTavern/public/scripts/extensions/third-party/
   ```

3. Restart SillyTavern

## 🎮 Usage

### Toggle Panel
- **Click** the ⚡ button (bottom-right corner)
- **Or** use the slash command: `/hp-panel`

### Slash Command Options
```
/hp-panel         - Toggle panel visibility
/hp-panel show    - Show panel
/hp-panel hide    - Hide panel
/hp-panel refresh - Refresh stats display
```

### Quick Actions
| Button | Action |
|--------|--------|
| ⚡ Spell | Cast a random spell |
| 🏰 Travel | Move to a new location |
| 🎲 Roll | Roll a d20 for skill checks |
| 📊 Status | Display current stats |
| ⚔️ Duel | Initiate magical combat |
| 💤 Rest | Recover health and magic |
| 🧪 Heal | Use a healing potion |
| 🦌 Patronus | Cast your Patronus |

## 📋 Requirements

- SillyTavern version 1.12.0 or higher
- Harry Potter World Quick Replies (optional, enhances experience)

## 🏠 Hogwarts Houses

The panel automatically styles based on your house:
- **Gryffindor** - Red and gold
- **Slytherin** - Green and silver
- **Ravenclaw** - Blue and bronze
- **Hufflepuff** - Yellow and black

## ⚙️ Variables

The panel reads these chat variables:

| Variable | Purpose | Default |
|----------|---------|---------|
| `hp_house` | Your Hogwarts house | "Unknown" |
| `hp_year` | School year (1-7) | "1" |
| `hp_health` | Health points (0-100) | 100 |
| `hp_magic` | Magic energy (0-100) | 100 |
| `hp_location` | Current location | "Great Hall" |
| `hp_patronus` | Your Patronus form | "" |

Initialize these with the "🧙 New Character" Quick Reply from Harry Potter World package.

## 🔧 Troubleshooting

### Panel not appearing
- Make sure the extension is enabled in Extensions menu
- Check browser console (F12) for errors
- Try refreshing SillyTavern

### Stats showing "Unknown"
- Run the "🧙 New Character" Quick Reply to initialize variables
- Or manually set variables with `/setvar key=hp_house value=Gryffindor`

### Button not responding
- Check that SillyTavern context API is available
- Ensure you're in an active chat

## 📄 License

MIT License - See [LICENSE](LICENSE) file

## 🙏 Credits

- Part of the [Harry Potter World](https://github.com/YourUsername/HarryPotterWorld) package
- Built for [SillyTavern](https://github.com/SillyTavern/SillyTavern)

## 📝 Changelog

### v1.0.0
- Initial release
- Floating RPG panel with house-colored badges
- 8 quick action buttons
- Health/Magic progress bars
- Slash command support
- Auto-refresh on chat events

