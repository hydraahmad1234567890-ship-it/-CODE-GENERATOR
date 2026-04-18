/* js/app.js */

/**
 * AI Code Writer & Debugger Studio
 * Main Application Entry Point
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize State (Load settings from localStorage)
    AppState.init();

    // 2. Initialize UI (Bind global events, theme, modals)
    UI.init();

    // 3. Initialize Features (Tabs, Navigation)
    Features.init();

    // 4. Initial connection check
    if (AppState.hasApiKey()) {
        UI.updateConnectionStatus(true);
    }

    // 5. Welcome Message
    console.log('%c AI Code Studio Loaded Successfully ', 'background: #0ea5e9; color: #fff; font-weight: bold; padding: 4px; border-radius: 4px;');
    
    // Check if it's the first time and show settings
    if (!AppState.hasApiKey()) {
        setTimeout(() => {
            Utils.showToast('Welcome! Please configure your API key to start.', 'info');
            UI.openSettingsModal();
        }, 1000);
    }
});
