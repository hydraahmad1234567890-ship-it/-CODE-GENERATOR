/* js/features.js */

const Features = {
    tabs: [
        { id: 'generator', name: 'Code Generator', icon: 'code-xml' },
        { id: 'debugger', name: 'Debugger', icon: 'bug' },
        { id: 'explainer', name: 'Code Explainer', icon: 'book-open' },
        { id: 'refactor', name: 'Refactoring', icon: 'zap' },
        { id: 'tests', name: 'Test Generator', icon: 'test-tube' },
        { id: 'translator', name: 'Translator', icon: 'languages' },
        { id: 'review', name: 'Code Review', icon: 'shield-check' },
        { id: 'docs', name: 'Docs Generator', icon: 'file-text' },
        { id: 'runner', name: 'JS Runner', icon: 'play' },
        { id: 'diff', name: 'Diff Viewer', icon: 'columns' }
    ],

    currentTab: 'generator',

    init() {
        this.renderTabButtons();
        this.switchTab(this.currentTab);
    },

    renderTabButtons() {
        const container = document.getElementById('tab-buttons');
        container.innerHTML = this.tabs.map(tab => `
            <button onclick="Features.switchTab('${tab.id}')" data-tab-id="${tab.id}" class="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-left group">
                <i data-lucide="${tab.icon}" class="w-5 h-5 opacity-70 group-hover:scale-110 transition-transform"></i>
                <span>${tab.name}</span>
            </button>
        `).join('');
        lucide.createIcons();
    },

    switchTab(tabId) {
        this.currentTab = tabId;
        
        // Update UI buttons
        document.querySelectorAll('#tab-buttons button').forEach(btn => {
            const isActive = btn.dataset.tabId === tabId;
            btn.className = `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-left group ${
                isActive 
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30' 
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-bg/50'
            }`;
        });

        this.renderTabContent(tabId);
    },

    renderTabContent(tabId) {
        const container = document.getElementById('tab-content');
        container.className = 'animate-fade-in flex-1 h-full flex flex-col';
        
        const content = this.getTabTemplate(tabId);
        container.innerHTML = content;
        lucide.createIcons();
        
        // Execute tab-specific init
        if (tabId === 'diff') this.initDiffTab();
        if (tabId === 'runner') this.initRunnerTab();
    },

    getTabTemplate(tabId) {
        const commonLayout = (id, icon, title, desc, inputs, outputHeader = 'Output') => `
            <div class="max-w-6xl mx-auto w-full h-full flex flex-col gap-6">
                <div class="flex items-center gap-4">
                    <div class="p-3 bg-brand-100 dark:bg-brand-900/20 rounded-2xl text-brand-600">
                        <i data-lucide="${icon}" class="w-8 h-8"></i>
                    </div>
                    <div>
                        <h2 class="text-2xl font-heading font-bold">${title}</h2>
                        <p class="text-gray-500 dark:text-gray-400 text-sm">${desc}</p>
                    </div>
                </div>

                <div class="grid lg:grid-cols-2 gap-6 flex-1 min-h-0 overflow-hidden">
                    <div class="flex flex-col gap-4 bg-white dark:bg-dark-panel p-6 rounded-2xl border border-gray-200 dark:border-dark-border shadow-sm overflow-y-auto custom-scrollbar">
                        ${inputs}
                        <button onclick="Features.execute('${id}')" id="exec-btn-${id}" class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-brand-600/20 active:scale-[0.98] flex items-center justify-center gap-2">
                            <i data-lucide="sparkles" class="w-5 h-5"></i> Execute
                        </button>
                    </div>
                    
                    <div class="flex flex-col gap-4 bg-white dark:bg-dark-panel p-6 rounded-2xl border border-gray-200 dark:border-dark-border shadow-sm overflow-hidden min-h-0">
                        <div class="flex items-center justify-between">
                            <h3 class="font-heading font-semibold text-gray-700 dark:text-gray-300">${outputHeader}</h3>
                            <div class="flex gap-2" id="output-actions-${id}">
                                <!-- Actions like Copy -->
                            </div>
                        </div>
                        <div id="output-${id}" class="flex-1 bg-gray-50 dark:bg-dark-bg rounded-xl p-4 overflow-y-auto custom-scrollbar border border-gray-100 dark:border-gray-800 font-mono text-sm whitespace-pre-wrap">
                            <div class="h-full flex flex-col items-center justify-center text-gray-400 opacity-50 italic">
                                 Results will appear here...
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        switch(tabId) {
            case 'generator':
                return commonLayout('generator', 'code-xml', 'Code Generator', 'Turn natural language into production-ready code.', `
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Prompt</label>
                            <textarea id="prompt-generator" placeholder="e.g., Write a React component for a data table with pagination..." class="w-full h-40 p-4 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-brand-500 outline-none resize-none"></textarea>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Language</label>
                            <select id="lang-generator" class="w-full px-4 py-2 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-brand-500 outline-none">
                                <option value="javascript">JavaScript</option>
                                <option value="typescript">TypeScript</option>
                                <option value="python">Python</option>
                                <option value="java">Java</option>
                                <option value="cpp">C++</option>
                                <option value="rust">Rust</option>
                                <option value="go">Go</option>
                            </select>
                        </div>
                    </div>
                `);

            case 'debugger':
                return commonLayout('debugger', 'bug', 'Smart Debugger', 'AI-assisted bug fixing and error analysis.', `
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Source Code</label>
                            <textarea id="code-debugger" placeholder="Paste your buggy code here..." class="w-full h-40 p-4 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl font-mono text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none"></textarea>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Error Message (Optional)</label>
                            <textarea id="error-debugger" placeholder="Paste the error output from console..." class="w-full h-24 p-4 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl font-mono text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none"></textarea>
                        </div>
                    </div>
                `);

            case 'explainer':
                return commonLayout('explainer', 'book-open', 'Code Explainer', 'Understand complex logic with plain-English breakdowns.', `
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Code Snippet</label>
                            <textarea id="code-explainer" placeholder="Paste code to explain..." class="w-full h-64 p-4 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl font-mono text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none"></textarea>
                        </div>
                    </div>
                `);

            case 'refactor':
                return commonLayout('refactor', 'zap', 'Refactoring Assistant', 'Optimize for performance, clean code, or patterns.', `
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Original Code</label>
                            <textarea id="code-refactor" placeholder="Paste code to refactor..." class="w-full h-40 p-4 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl font-mono text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none"></textarea>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Goal</label>
                            <select id="goal-refactor" class="w-full px-4 py-2 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-brand-500 outline-none">
                                <option value="readability">Improve Readability</option>
                                <option value="performance">Optimize Performance</option>
                                <option value="patterns">Apply Design Patterns</option>
                                <option value="shorten">Make it Concise</option>
                            </select>
                        </div>
                    </div>
                `);

            case 'tests':
                return commonLayout('tests', 'test-tube', 'Unit Test Generator', 'Automatic coverage for edge cases and logic.', `
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Implementation</label>
                            <textarea id="code-tests" placeholder="Paste code to generate tests for..." class="w-full h-40 p-4 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl font-mono text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none"></textarea>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Framework</label>
                            <select id="framework-tests" class="w-full px-4 py-2 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-brand-500 outline-none">
                                <option value="jest">Jest (JavaScript)</option>
                                <option value="pytest">Pytest (Python)</option>
                                <option value="junit">JUnit (Java)</option>
                                <option value="go-test">Go Test</option>
                            </select>
                        </div>
                    </div>
                `);

            case 'translator':
                return commonLayout('translator', 'languages', 'Logic Translator', 'Translate logic seamlessly between languages.', `
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Source Code</label>
                            <textarea id="code-translator" placeholder="Paste code to translate..." class="w-full h-40 p-4 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl font-mono text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none"></textarea>
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                             <div>
                                <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">From</label>
                                <select id="from-translator" class="w-full px-4 py-2 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-brand-500 outline-none">
                                    <option value="python">Python</option>
                                    <option value="javascript">JavaScript</option>
                                    <option value="java">Java</option>
                                    <option value="cpp">C++</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">To</label>
                                <select id="to-translator" class="w-full px-4 py-2 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-brand-500 outline-none">
                                    <option value="javascript">JavaScript</option>
                                    <option value="python">Python</option>
                                    <option value="java">Java</option>
                                    <option value="rust">Rust</option>
                                </select>
                            </div>
                        </div>
                    </div>
                `);

            case 'review':
                return commonLayout('review', 'shield-check', 'Security & Quality Review', 'Comprehensive audit for vulnerabilities and style.', `
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Code to Review</label>
                            <textarea id="code-review" placeholder="Paste code to audit..." class="w-full h-64 p-4 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl font-mono text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none"></textarea>
                        </div>
                    </div>
                `);

            case 'docs':
                return commonLayout('docs', 'file-text', 'Documentation Generator', 'Generate clean, standard-compliant comments.', `
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Function/Class Code</label>
                            <textarea id="code-docs" placeholder="Paste code for doc generation..." class="w-full h-40 p-4 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl font-mono text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none"></textarea>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Format</label>
                            <select id="format-docs" class="w-full px-4 py-2 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl focus:ring-2 focus:ring-brand-500 outline-none">
                                <option value="jsdoc">JSDoc</option>
                                <option value="docstring">Python Docstring</option>
                                <option value="javadoc">Javadoc</option>
                                <option value="comments">Inline Comments</option>
                            </select>
                        </div>
                    </div>
                `);

            case 'runner':
                return `
                    <div class="max-w-6xl mx-auto w-full h-full flex flex-col gap-6">
                        <div class="flex items-center gap-4">
                            <div class="p-3 bg-brand-100 dark:bg-brand-900/20 rounded-2xl text-brand-600">
                                <i data-lucide="play" class="w-8 h-8"></i>
                            </div>
                            <div>
                                <h2 class="text-2xl font-heading font-bold">JavaScript Playground</h2>
                                <p class="text-gray-500 dark:text-gray-400 text-sm">Execute code in a secure sandboxed environment.</p>
                            </div>
                        </div>

                        <div class="grid lg:grid-cols-2 gap-6 flex-1 min-h-0">
                            <div class="flex flex-col gap-4 bg-white dark:bg-dark-panel p-6 rounded-2xl border border-gray-200 dark:border-dark-border shadow-sm">
                                <label class="block text-xs font-semibold uppercase tracking-wider text-gray-400">JS Input</label>
                                <textarea id="runner-input" placeholder="console.log('Hello World');" class="flex-1 w-full p-4 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl font-mono text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none">console.log("Welcome to AI Code Studio!");\nconsole.log("Sum:", 10 + 20);</textarea>
                                <button id="run-btn" class="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-green-600/20 active:scale-[0.98] flex items-center justify-center gap-2">
                                    <i data-lucide="play-circle" class="w-5 h-5"></i> Run Code
                                </button>
                            </div>
                            
                            <div class="flex flex-col gap-4 bg-white dark:bg-dark-panel p-6 rounded-2xl border border-gray-200 dark:border-dark-border shadow-sm overflow-hidden">
                                <h3 class="font-heading font-semibold text-gray-700 dark:text-gray-300">Console Output</h3>
                                <div id="runner-output" class="flex-1 bg-black rounded-xl p-4 overflow-y-auto custom-scrollbar font-mono text-green-400 text-xs whitespace-pre-wrap border border-gray-800">
                                    > Ready.
                                </div>
                            </div>
                        </div>
                    </div>
                `;

            case 'diff':
                return `
                    <div class="max-w-6xl mx-auto w-full h-full flex flex-col gap-6">
                        <div class="flex items-center gap-4">
                            <div class="p-3 bg-brand-100 dark:bg-brand-900/20 rounded-2xl text-brand-600">
                                <i data-lucide="columns" class="w-8 h-8"></i>
                            </div>
                            <div>
                                <h2 class="text-2xl font-heading font-bold">Diff Viewer</h2>
                                <p class="text-gray-500 dark:text-gray-400 text-sm">Compare two code blocks to see precise changes.</p>
                            </div>
                        </div>

                        <div class="grid lg:grid-cols-2 gap-6 min-h-[300px]">
                            <div class="flex flex-col gap-2">
                                <label class="text-xs font-semibold text-red-500 uppercase tracking-wider">Original</label>
                                <textarea id="diff-old" class="flex-1 w-full p-4 bg-white dark:bg-dark-panel border border-gray-200 dark:border-dark-border rounded-xl font-mono text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none min-h-[200px]"></textarea>
                            </div>
                            <div class="flex flex-col gap-2">
                                <label class="text-xs font-semibold text-green-500 uppercase tracking-wider">Modified</label>
                                <textarea id="diff-new" class="flex-1 w-full p-4 bg-white dark:bg-dark-panel border border-gray-200 dark:border-dark-border rounded-xl font-mono text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none min-h-[200px]"></textarea>
                            </div>
                        </div>
                        
                        <div class="bg-white dark:bg-dark-panel p-6 rounded-2xl border border-gray-200 dark:border-dark-border shadow-sm flex-1 min-h-0 flex flex-col overflow-hidden">
                            <div class="flex items-center justify-between mb-4">
                                <h3 class="font-heading font-semibold">Visual Diff</h3>
                                <button id="calculate-diff" class="px-6 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-medium transition-all">
                                    Compare Now
                                </button>
                            </div>
                            <div id="diff-output" class="flex-1 bg-gray-50 dark:bg-dark-bg rounded-xl p-4 overflow-y-auto custom-scrollbar border border-gray-100 dark:border-gray-800 font-mono text-xs whitespace-pre">
                                <div class="text-gray-400 italic">Differences will be highlighted here...</div>
                            </div>
                        </div>
                    </div>
                `;
        }
    },

    async execute(tabId) {
        const outputEl = document.getElementById(`output-${tabId}`);
        const actionsEl = document.getElementById(`output-actions-${tabId}`);
        const execBtn = document.getElementById(`exec-btn-${tabId}`);
        
        UI.renderLoading(`output-${tabId}`);
        execBtn.disabled = true;

        try {
            let prompt = '';
            let system = '';

            switch(tabId) {
                case 'generator':
                    const gPrompt = document.getElementById('prompt-generator').value;
                    const gLang = document.getElementById('lang-generator').value;
                    system = `You are an expert ${gLang} developer. Generate clean, efficient, and well-commented code based on the description. Output ONLY the code block.`;
                    prompt = `Write code for: ${gPrompt}\nLanguage: ${gLang}`;
                    break;
                
                case 'debugger':
                    const dCode = document.getElementById('code-debugger').value;
                    const dErr = document.getElementById('error-debugger').value;
                    system = "You are a debugging expert. Analyze the code and provided error. Explain what is wrong and provide the corrected code. Start with a short explanation, then the code block.";
                    prompt = `Code:\n${dCode}\n\nError:\n${dErr}`;
                    break;

                case 'explainer':
                    const eCode = document.getElementById('code-explainer').value;
                    system = "You are a technical teacher. Explain the following code line-by-line in simple terms.";
                    prompt = `Explain this:\n${eCode}`;
                    break;

                case 'refactor':
                    const rCode = document.getElementById('code-refactor').value;
                    const rGoal = document.getElementById('goal-refactor').value;
                    system = `You are a software architect. Refactor the code with the goal: ${rGoal}. Focus on best practices and simplicity. Provide the refactored code and a brief list of changes.`;
                    prompt = `Refactor this code:\n${rCode}`;
                    break;

                case 'tests':
                    const tCode = document.getElementById('code-tests').value;
                    const tFrame = document.getElementById('framework-tests').value;
                    system = `You are a QA Engineer. Generate comprehensive unit tests for the following code using ${tFrame}. Cover edge cases and common scenarios.`;
                    prompt = `Generate tests for:\n${tCode}`;
                    break;

                case 'translator':
                    const trCode = document.getElementById('code-translator').value;
                    const trFrom = document.getElementById('from-translator').value;
                    const trTo = document.getElementById('to-translator').value;
                    system = `You are a polyglot programmer. Translate the following ${trFrom} code into ${trTo} while maintaining identical logic and performance.`;
                    prompt = `Translate from ${trFrom} to ${trTo}:\n${trCode}`;
                    break;

                case 'review':
                    const revCode = document.getElementById('code-review').value;
                    system = "You are a senior code reviewer. Analyze the code for security vulnerabilities, performance bottlenecks, and style issues. Provide feedback in bullet points with severity (High/Med/Low).";
                    prompt = `Review this code:\n${revCode}`;
                    break;

                case 'docs':
                    const docCode = document.getElementById('code-docs').value;
                    const docFormat = document.getElementById('format-docs').value;
                    system = `You are a documentation expert. Generate ${docFormat} style documentation/comments for the provided code. Output ONLY the code with documentation.`;
                    prompt = `Document this:\n${docCode}`;
                    break;
            }

            const response = await API.call([
                { role: 'system', content: system },
                { role: 'user', content: prompt }
            ]);

            // Filter code if necessary
            let formattedOutput = response;
            const codeOnly = API.extractCode(response);

            // Update UI
            outputEl.innerHTML = `<code class="language-javascript">${Utils.escapeHtml(response)}</code>`; // Placeholder highlight
            
            // Re-apply prism if it's mostly code
            if (codeOnly !== response) {
                outputEl.innerHTML = `<pre class="language-javascript"><code>${Utils.escapeHtml(response)}</code></pre>`;
                Prism.highlightAllUnder(outputEl);
            }

            // Render buttons
            actionsEl.innerHTML = `
                <button onclick="Utils.copyToClipboard(\`${codeOnly.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`)" class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-500 transition-colors" title="Copy Code">
                    <i data-lucide="copy" class="w-4 h-4"></i>
                </button>
                <button onclick="Utils.download('studio-output.txt', \`${codeOnly.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`)" class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-500 transition-colors" title="Download">
                    <i data-lucide="download" class="w-4 h-4"></i>
                </button>
                ${tabId === 'generator' ? `<button onclick="Features.insertToDebugger(\`${codeOnly.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`)" class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-brand-500 transition-colors" title="Send to Debugger">
                    <i data-lucide="bug" class="w-4 h-4"></i>
                </button>` : ''}
            `;
            lucide.createIcons();

        } catch (e) {
            outputEl.innerHTML = `<div class="text-red-500 p-4 border border-red-200 rounded-lg bg-red-50 dark:bg-red-900/10">Error: ${e.message}</div>`;
        } finally {
            execBtn.disabled = false;
        }
    },

    insertToDebugger(code) {
        this.switchTab('debugger');
        setTimeout(() => {
            const el = document.getElementById('code-debugger');
            if (el) el.value = code;
        }, 100);
    },

    initDiffTab() {
        document.getElementById('calculate-diff').addEventListener('click', () => {
            const oldText = document.getElementById('diff-old').value;
            const newText = document.getElementById('diff-new').value;
            const output = Utils.computeDiff(oldText, newText);
            document.getElementById('diff-output').innerHTML = output || '<div class="text-gray-400">No differences found.</div>';
        });
    },

    initRunnerTab() {
        document.getElementById('run-btn').addEventListener('click', () => {
            const input = document.getElementById('runner-input').value;
            const outputEl = document.getElementById('runner-output');
            outputEl.innerHTML = '> Running...\n';

            const logs = [];
            const originalLog = console.log;
            const originalWarn = console.warn;
            const originalError = console.error;

            console.log = (...args) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : a).join(' '));
            console.warn = (...args) => logs.push('[WARN] ' + args.join(' '));
            console.error = (...args) => logs.push('[ERROR] ' + args.join(' '));

            try {
                // Function sandbox
                const sandbox = new Function(input);
                sandbox();
                outputEl.innerHTML = logs.length ? logs.join('\n') : '> Executed successfully (no output).';
            } catch (err) {
                outputEl.innerHTML = `<span class="text-red-500">RUNTIME ERROR: ${err.message}</span>\n${logs.join('\n')}`;
            }

            console.log = originalLog;
            console.warn = originalWarn;
            console.error = originalError;
        });
    }
};
