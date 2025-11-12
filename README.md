# Swappy Screenshot GNOME Extension

Custom GNOME Shell extension that automatically opens screenshots in Swappy for editing.

## Features
- Hooks into GNOME's native screenshot system
- Automatically launches Swappy when a screenshot is taken
- Works with all screenshot methods (Print Screen, area select, window)
- No file watcher needed

## Installation

The extension is symlinked from this directory to:
```
~/.local/share/gnome-shell/extensions/swappy-screenshot@brian.dekkpro.no
```

To reinstall after changes:
```bash
gnome-extensions disable swappy-screenshot@brian.dekkpro.no
gnome-extensions enable swappy-screenshot@brian.dekkpro.no
```

Or restart GNOME Shell (Wayland: log out/in, X11: Alt+F2, type 'r', Enter)

## Files
- `extension.js` - Main extension code
- `metadata.json` - Extension metadata for GNOME Shell
- `README.md` - This file

## Configuration
Edit `extension.js` to customize behavior.

## Requirements
- GNOME Shell 45+
- swappy installed (`dnf install swappy`)

## Troubleshooting

Check extension logs:
```bash
journalctl -f -o cat /usr/bin/gnome-shell | grep -i swappy
```

List installed extensions:
```bash
gnome-extensions list
```

Check extension status:
```bash
gnome-extensions info swappy-screenshot@brian.dekkpro.no
```

## Author
Brian @ Dekkpro
Created: November 2025
