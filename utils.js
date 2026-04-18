/* js/utils.js */

const Utils = {
    // Syntax Highlighting
    highlight(code, language) {
        if (!window.Prism) return code;
        
        // Map common language names to Prism identifiers
        const langMap = {
            'js': 'javascript',
            'ts': 'typescript',
            'py': 'python',
            'cpp': 'cpp',
            'cs': 'csharp',
            'go': 'go',
            'java': 'java',
            'rust': 'rust',
            'html': 'html',
            'css': 'css'
        };
        
        const prismLang = langMap[language] || language || 'clike';
        
        try {
            return Prism.highlight(code, Prism.languages[prismLang] || Prism.languages.clike, prismLang);
        } catch (e) {
            console.warn('Prism highlighting failed', e);
            return code;
        }
    },

    // Clipboard
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.showToast('Copied to clipboard!', 'success');
            return true;
        } catch (err) {
            this.showToast('Failed to copy', 'error');
            return false;
        }
    },

    // Toast Notifications
    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border animate-slide-up transition-all duration-300`;
        
        const colors = {
            success: 'bg-green-50 border-green-200 text-green-700 dark:bg-green-900/20 dark:border-green-800',
            error: 'bg-red-50 border-red-200 text-red-700 dark:bg-red-900/20 dark:border-red-800',
            info: 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-900/20 dark:border-blue-800'
        };

        const icons = {
            success: 'check-circle',
            error: 'alert-circle',
            info: 'info'
        };

        toast.classList.add(...colors[type].split(' '));
        
        toast.innerHTML = `
            <i data-lucide="${icons[type]}" class="w-5 h-5"></i>
            <span class="text-sm font-medium">${message}</span>
        `;

        container.appendChild(toast);
        lucide.createIcons();

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(-10px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    // Diff Calculation using jsdiff
    computeDiff(oldText, newText) {
        if (!window.Diff) return 'Diff library not loaded';
        
        const changes = Diff.diffLines(oldText, newText);
        let result = '';
        
        changes.forEach((part) => {
            const colorClass = part.added ? 'diff-added' : part.removed ? 'diff-removed' : '';
            const prefix = part.added ? '+ ' : part.removed ? '- ' : '  ';
            
            const lines = part.value.split('\n');
            if (lines[lines.length - 1] === '') lines.pop(); // Remove trailing empty line from split
            
            lines.forEach(line => {
                result += `<div class="${colorClass}">${this.escapeHtml(prefix + line)}</div>`;
            });
        });
        
        return result;
    },

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    // Download file
    download(filename, text) {
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
        element.setAttribute('download', filename);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    }
};
