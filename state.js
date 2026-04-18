/* js/state.js */

const AppState = {
    settings: {
        apiKey: '',
        model: 'gpt-3.5-turbo',
        temperature: 0.2,
        maxTokens: 2000,
        endpoint: 'https://api.openai.com/v1',
        darkMode: true
    },

    init() {
        const saved = localStorage.getItem('ai_studio_settings');
        if (saved) {
            try {
                this.settings = { ...this.settings, ...JSON.parse(saved) };
            } catch (e) {
                console.error('Failed to parse saved settings', e);
            }
        }
        
        // Dark mode preference
        if (this.settings.darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    },

    save() {
        localStorage.setItem('ai_studio_settings', JSON.stringify(this.settings));
    },

    updateSettings(newSettings) {
        this.settings = { ...this.settings, ...newSettings };
        this.save();
    },

    getApiKey() {
        return this.settings.apiKey;
    },

    hasApiKey() {
        return !!this.settings.apiKey && this.settings.apiKey.startsWith('sk-');
    }
};

AppState.init();
