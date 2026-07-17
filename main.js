"use strict";
var obsidian = require('obsidian');

class OpenInNewTabPlugin extends obsidian.Plugin {
    getFileFromClickTarget(target) {
        const fileTitleEl = target.closest('.nav-file-title');
        if (!fileTitleEl) return null;
        const path = fileTitleEl.getAttribute('data-path');
        if (!path) return null;
        const file = this.app.vault.getAbstractFileByPath(path);
        return file instanceof obsidian.TFile ? file : null;
    }

    clickHandler = (evt) => {
        if (evt.button !== 0 || evt.ctrlKey || evt.metaKey || evt.altKey || evt.shiftKey) return;
        const target = evt.target;
        if (!target.closest('.nav-files-container')) return;
        const file = this.getFileFromClickTarget(target);
        if (file) {
            evt.preventDefault();
            evt.stopPropagation();
            this.app.workspace.getLeaf('tab').openFile(file);
        }
    };

    async onload() {
        this.addCommand({
            id: 'open-active-in-new-tab',
            name: 'Open current note in new tab',
            checkCallback: (checking) => {
                const activeFile = this.app.workspace.getActiveFile();
                if (activeFile) {
                    if (!checking) this.app.workspace.getLeaf('tab').openFile(activeFile);
                    return true;
                }
                return false;
            }
        });

        this.registerDomEvent(document, 'click', this.clickHandler, true);
    }

    onunload() {}
}

module.exports = OpenInNewTabPlugin;