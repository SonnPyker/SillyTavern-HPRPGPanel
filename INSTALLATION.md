# Installation Guide for HP RPG Panel Extension

## SillyTavern Extension System Overview

SillyTavern's third-party extension system works by:
1. Cloning Git repositories into `public/scripts/extensions/third-party/`
2. Reading `manifest.json` to load the extension
3. Injecting JS/CSS files specified in the manifest

### Required Files for Git-Based Installation

```
repository-root/
├── manifest.json     # REQUIRED - Extension metadata
├── index.js          # Main JavaScript file
├── style.css         # Stylesheet (optional)
├── README.md         # Documentation (recommended)
└── LICENSE           # License file (recommended)
```

### Manifest.json Required Fields

```json
{
    "display_name": "Extension Name",    // Required: Shown in UI
    "loading_order": 100,                // Required: Load priority
    "requires": [],                      // Required: Dependencies
    "optional": [],                      // Required: Optional deps
    "js": "index.js",                    // Required: Main JS file
    "css": "style.css",                  // Optional: Stylesheet
    "author": "Author Name",             // Recommended
    "version": "1.0.0",                  // Recommended
    "homePage": "https://github.com/...", // Recommended
    "auto_update": true                  // Enable auto-updates
}
```

---

## Installation Methods

### Method 1: SillyTavern UI (Recommended)

1. **Open SillyTavern** in your browser

2. **Navigate to Extensions**
   - Click the **🧩 Extensions** icon in the top bar
   - Or press `Alt + E`

3. **Find "Install Extension"**
   - Scroll down in the Extensions panel
   - Look for "Install extension" section
   - There's a text input field for Git URL

4. **Enter Repository URL**
   ```
   https://github.com/YourUsername/SillyTavern-HPRPGPanel
   ```

5. **Click Install**
   - SillyTavern will clone the repository
   - Extension appears in the list when complete

6. **Refresh Page**
   - Press `F5` or click the refresh prompt
   - The ⚡ button should appear

### Method 2: Git Clone (Manual)

```bash
# Navigate to SillyTavern extensions folder
cd /path/to/SillyTavern/public/scripts/extensions/third-party

# Clone the repository
git clone https://github.com/YourUsername/SillyTavern-HPRPGPanel

# Restart SillyTavern
```

### Method 3: Download ZIP

1. Download repository as ZIP from GitHub
2. Extract to `SillyTavern/public/scripts/extensions/third-party/`
3. Rename folder to `SillyTavern-HPRPGPanel` (remove `-main` suffix if present)
4. Restart SillyTavern

---

## Setting Up Your Own Git Repository

If you want to host this extension yourself:

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Name: `SillyTavern-HPRPGPanel`
3. Initialize with README: No (we have our own)
4. Create repository

### Step 2: Push Files

```bash
cd SillyTavern-HPRPGPanel

git init
git add .
git commit -m "Initial release v1.0.0"
git branch -M main
git remote add origin https://github.com/YourUsername/SillyTavern-HPRPGPanel.git
git push -u origin main
```

### Step 3: Update manifest.json

Edit `manifest.json` and change:
```json
"homePage": "https://github.com/YourUsername/SillyTavern-HPRPGPanel"
```

### Step 4: Create Release (Optional)

1. Go to repository → Releases → Create new release
2. Tag: `v1.0.0`
3. Title: "HP RPG Panel v1.0.0"
4. Publish release

---

## Verification

After installation, verify:

1. **Extension Listed**
   - Open Extensions panel (🧩)
   - "Harry Potter RPG Panel" should appear
   - Toggle should be ON

2. **Toggle Button Visible**
   - Look for ⚡ button in bottom-right corner
   - Click to open panel

3. **No Console Errors**
   - Press F12 → Console tab
   - Should see: `[hp-rpg-panel] HP RPG Panel ready!`
   - No red error messages

---

## Troubleshooting

### "Extension not found"
- Check folder name matches repository name
- Verify `manifest.json` exists and is valid JSON
- Check file permissions

### "Git clone failed"
- Verify Git is installed on server
- Check repository URL is correct
- Ensure repository is public (or provide credentials)

### "Extension loads but panel doesn't appear"
- Check browser console for errors
- Verify `index.js` has no syntax errors
- Try disabling other extensions to check conflicts

### "Stats show undefined"
- Initialize variables with Quick Replies
- Use `/setvar key=hp_house value=Gryffindor` to test

---

## Updating the Extension

### Via UI
1. Extensions panel → Find HP RPG Panel
2. Click "Check for updates" if available
3. Or delete and reinstall

### Via Git
```bash
cd SillyTavern/public/scripts/extensions/third-party/SillyTavern-HPRPGPanel
git pull origin main
```

Then refresh SillyTavern.

