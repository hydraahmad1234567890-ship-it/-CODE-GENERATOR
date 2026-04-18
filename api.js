/* js/api.js */

const API = {
    async call(messages) {
        const { apiKey, model, temperature, maxTokens, endpoint } = AppState.settings;

        if (!apiKey) {
            Utils.showToast('Please set your API key in settings', 'error');
            throw new Error('No API key');
        }

        const url = `${endpoint}/chat/completions`;

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`,
                    'HTTP-Referer': window.location.href,
                    'X-Title': 'AI Code Studio'
                },
                body: JSON.stringify({
                    model,
                    messages,
                    temperature: parseFloat(temperature),
                    max_tokens: parseInt(maxTokens)
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error?.message || 'API request failed');
            }

            const data = await response.json();
            return data.choices[0].message.content;
        } catch (error) {
            console.error('API Error:', error);
            Utils.showToast(error.message, 'error');
            throw error;
        }
    },

    async testConnection() {
        try {
            await this.call([{ role: 'user', content: 'Say "connected" if you can hear me.' }]);
            return true;
        } catch (e) {
            return false;
        }
    },

    // Helper to extract code blocks from markdown response
    extractCode(markdown) {
        const regex = /```(?:\w+)?\s*([\s\S]*?)```/g;
        const matches = [...markdown.matchAll(regex)];
        if (matches.length > 0) {
            return matches.map(m => m[1].trim()).join('\n\n');
        }
        return markdown; // Return as is if no blocks found
    }
};
