import GLib from 'gi://GLib';
import Gio from 'gi://Gio';
import Shell from 'gi://Shell';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';

export default class SwappyScreenshotExtension extends Extension {
    enable() {
        this._screenshot = Main.screenshotUI;

        // Add custom action when screenshot is taken
        this._signalId = this._screenshot.connect('screenshot-taken', (actor, path) => {
            this._openInSwappy(path);
        });

        log('Swappy Screenshot extension enabled');
    }

    disable() {
        if (this._signalId) {
            this._screenshot.disconnect(this._signalId);
            this._signalId = null;
        }

        log('Swappy Screenshot extension disabled');
    }

    _openInSwappy(path) {
        try {
            // Launch swappy with the screenshot file
            const proc = Gio.Subprocess.new(
                ['swappy', '-f', path],
                Gio.SubprocessFlags.NONE
            );

            log(`Opening screenshot in Swappy: ${path}`);
        } catch (e) {
            logError(e, 'Failed to open screenshot in Swappy');
        }
    }
}
