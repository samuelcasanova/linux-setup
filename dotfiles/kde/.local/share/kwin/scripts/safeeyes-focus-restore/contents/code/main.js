let lastUserWindow = workspace.activeWindow;
let breakOnScreen = false;

function isSafeEyes(window) {
    return window.resourceClass.toLowerCase().includes("safeeyes");
}

workspace.windowActivated.connect(window => {
    if (!window || isSafeEyes(window)) {
        return;
    }
    if (!breakOnScreen) {
        lastUserWindow = window;
    }
});

workspace.windowAdded.connect(window => {
    if (isSafeEyes(window)) {
        breakOnScreen = true;
    }
});

workspace.windowRemoved.connect(window => {
    if (window === lastUserWindow) {
        lastUserWindow = null;
        return;
    }
    if (!breakOnScreen || !isSafeEyes(window)) {
        return;
    }
    if (workspace.windowList().some(other => other !== window && isSafeEyes(other))) {
        return;
    }
    breakOnScreen = false;
    if (lastUserWindow) {
        workspace.activeWindow = lastUserWindow;
    }
});
