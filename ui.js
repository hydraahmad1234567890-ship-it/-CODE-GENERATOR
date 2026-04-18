/* js/ui.js */

const UI = {
    init() {
        this.bindEvents();
        this.updateConnectionStatus();
    },

    bindEvents() {
        // Theme Toggle
        document.getElementById('theme-toggle').addEventListener('click', () => {
            const isDark = document.documentElement.classList.toggle('dark');
            AppState.updateSettings({ darkMode: isDark });
        });

        // Settings Modal
        const modal = document.getElementById('settings-modal');
        document.getElementById('settings-btn').addEventListener('click', () => {
            this.openSettingsModal();
        });

        modal.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', () => modal.classList.add('hidden'));
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.add('hidden');
        });

        // Save Settings
        document.getElementById('save-settings').addEventListener('click', () => {
            this.saveSettingsFromUI();
        });

        // Test Connection
        document.getElementById('test-connection').addEventListener('click', async () => {
            const btn = document.getElementById('test-connection');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<div class="spinner"></div> Testing...';
            btn.disabled = true;

            const success = await API.testConnection();
            
            btn.innerHTML = originalText;
            btn.disabled = false;

            if (success) {
                Utils.showToast('Connection successful!', 'success');
                this.updateConnectionStatus(true);
            } else {
                Utils.showToast('Connection failed. Check your API key.', 'error');
                this.updateConnectionStatus(false);
            }
        });

        // Temperature display
        document.getElementById('temp-range').addEventListener('input', (e) => {
            document.getElementById('temp-val').textContent = e.target.value;
        });

        // Key visibility
        document.getElementById('toggle-key-visibility').addEventListener('click', () => {
            const input = document.getElementById('api-key-input');
            const icon = document.querySelector('#toggle-key-visibility i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.setAttribute('data-lucide', 'eye-off');
            } else {
                input.type = 'password';
                icon.setAttribute('data-lucide', 'eye');
            }
            lucide.createIcons();
        });
    },

    openSettingsModal() {
        const modal = document.getElementById('settings-modal');
        const settings = AppState.settings;

        document.getElementById('api-key-input').value = settings.apiKey;
        document.getElementById('model-select').value = settings.model;
        document.getElementById('temp-range').value = settings.temperature;
        document.getElementById('temp-val').textContent = settings.temperature;
        document.getElementById('max-tokens-input').value = settings.maxTokens;
        document.getElementById('endpoint-input').value = settings.endpoint;

        modal.classList.remove('hidden');
        lucide.createIcons();
    },

    saveSettingsFromUI() {
        let apiKey = document.getElementById('api-key-input').value.trim();
        let endpoint = document.getElementById('endpoint-input').value.trim() || 'https://api.openai.com/v1';

        // Auto-detect OpenRouter
        if (apiKey.startsWith('sk-or-') && endpoint === 'https://api.openai.com/v1') {
            endpoint = 'https://openrouter.ai/api/v1';
            Utils.showToast('OpenRouter detected! Endpoint updated.', 'info');
        }

        const newSettings = {
            apiKey: apiKey,
            model: document.getElementById('model-select').value,
            temperature: document.getElementById('temp-range').value,
            maxTokens: document.getElementById('max-tokens-input').value,
            endpoint: endpoint
        };

        AppState.updateSettings(newSettings);
        document.getElementById('settings-modal').classList.add('hidden');
        Utils.showToast('Settings saved!', 'success');
        this.updateConnectionStatus();
    },

    updateConnectionStatus(isForcedSuccess = null) {
        const statusEl = document.getElementById('connection-status');
        const hasKey = AppState.hasApiKey();
        
        const isConnected = isForcedSuccess !== null ? isForcedSuccess : hasKey;

        if (isConnected) {
            statusEl.className = 'flex items-center gap-2 text-sm px-3 py-1.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-800/50';
            statusEl.innerHTML = '<span class="w-2 h-2 rounded-full bg-green-500"></span> API Connected';
        } else {
            statusEl.className = 'flex items-center gap-2 text-sm px-3 py-1.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/50';
            statusEl.innerHTML = '<span class="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> API Disconnected';
        }
    },

    renderLoading(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center p-12 space-y-4 animate-fade-in">
                <div class="spinner w-12 h-12"></div>
                <p class="text-gray-500 dark:text-gray-400 font-medium">AI is thinking...</p>
            </div>
        `;
    }
};
