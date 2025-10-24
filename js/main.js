// Production-Ready Main Application
let selectedTemplate = null;
let currentMode = 'demo';
let parser, generator, aiGenerator;

const examples = {
    cli: "Create a Python CLI tool that reads a CSV file, filters rows where status equals 'active', and saves filtered data to a new CSV file",
    web: "Build a todo list web app with add task, delete task, and mark complete functionality. Save tasks to browser localStorage",
    ml: "Create a logistic regression model that trains on CSV data with 2 features to predict binary outcomes. Include train/test split",
    api: "Create a weather app that fetches data from OpenWeatherMap API and displays temperature, humidity, and conditions"
};

document.addEventListener('DOMContentLoaded', init);

function init() {
    parser = new SpecParser();
    generator = new CodeGenerator();
    aiGenerator = new AIGenerator();
    
    setupModeSelector();
    setupTemplateSelector();
    setupExamples();
    setupGenerateButton();
    loadSavedSettings();
}

function setupModeSelector() {
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentMode = this.dataset.mode;
            
            const aiConfig = document.getElementById('aiConfigSection');
            aiConfig.style.display = currentMode === 'ai' ? 'block' : 'none';
        });
    });
}

function setupTemplateSelector() {
    document.querySelectorAll('.template-card').forEach(card => {
        card.addEventListener('click', function() {
            document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            selectedTemplate = this.dataset.template;
        });
    });
}

function setupExamples() {
    document.querySelectorAll('.example-link').forEach(link => {
        link.addEventListener('click', function() {
            const example = this.dataset.example;
            document.getElementById('spec').value = examples[example];
            
            document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));
            const card = document.querySelector(`[data-template="${example}"]`);
            if (card) {
                card.classList.add('selected');
                selectedTemplate = example;
            }
        });
    });
}

function setupGenerateButton() {
    const btn = document.getElementById('generateBtn');
    btn.addEventListener('click', generateProgram);
}

async function generateProgram() {
    const spec = document.getElementById('spec').value.trim();
    const btn = document.getElementById('generateBtn');
    
    if (!spec) {
        alert('❌ Please describe what program you want to create');
        return;
    }
    
    if (!selectedTemplate) {
        alert('❌ Please select a template type');
        return;
    }
    
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span>Generating...';
    
    try {
        let files;
        
        if (currentMode === 'ai') {
            const apiKey = document.getElementById('apiKey').value.trim();
            const provider = document.getElementById('aiProvider').value;
            
            if (!apiKey) {
                throw new Error('Please enter your API key for AI mode. Get a free key at: https://console.groq.com/keys');
            }
            
            showStatus('processing', '🤖 AI is generating your code... (10-30 seconds)');
            aiGenerator.setCredentials(provider, apiKey);
            
            try {
                files = await aiGenerator.generateCode(spec, selectedTemplate);
            } catch (aiError) {
                if (aiError.message.includes('401') || aiError.message.includes('Unauthorized')) {
                    throw new Error('Invalid API key. Please check your API key and try again. Get a free key at: https://console.groq.com/keys');
                }
                throw aiError;
            }
            
        } else {
            showStatus('processing', '⚙️ Generating from template...');
            const parsed = parser.parse(spec);
            
            if (!parsed.safetyCheck.safe) {
                throw new Error(parsed.safetyCheck.reason);
            }
            
            files = generator.generate(parsed, selectedTemplate);
        }
        
        showStatus('success', '✅ Program generated successfully!');
        displayFiles(files);
        setupDownload(files);
        
    } catch (error) {
        let errorMsg = error.message;
        if (errorMsg.includes('401') || errorMsg.includes('Unauthorized')) {
            errorMsg = '🔑 Invalid API key! Get a free Groq API key at: <a href="https://console.groq.com/keys" target="_blank" style="color: #fff; text-decoration: underline;">console.groq.com/keys</a><br><br>Or switch to <strong>Demo Mode</strong> (no API key needed)';
        }
        showStatus('error', `❌ ${errorMsg}`);
        console.error('Generation error:', error);
    } finally {
        btn.disabled = false;
        btn.innerHTML = '✨ Generate Program';
    }
}

function showStatus(type, message) {
    const output = document.getElementById('output');
    const status = document.getElementById('status');
    
    output.style.display = 'block';
    status.className = `status ${type}`;
    status.innerHTML = message;
    
    output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function displayFiles(files) {
    const fileList = document.getElementById('fileList');
    fileList.innerHTML = '<h3>� Generated Files</h3>';
    
    Object.entries(files).forEach(([filename, content]) => {
        const lines = content.split('\n').length;
        const size = new Blob([content]).size;
        const sizeKB = (size / 1024).toFixed(1);
        
        const ext = filename.split('.').pop();
        const icons = {
            'py': '🐍',
            'html': '🌐',
            'js': '⚡',
            'md': '📝',
            'css': '🎨',
            'json': '📋'
        };
        const icon = icons[ext] || '📄';
        
        const item = document.createElement('div');
        item.className = 'file-item';
        item.innerHTML = `
            <strong>
                <span class="file-icon">${icon}</span>
                ${filename}
            </strong>
            <div class="file-stats">
                <span>📏 ${lines} lines</span>
                <span>💾 ${sizeKB} KB</span>
            </div>
        `;
        fileList.appendChild(item);
    });
    
    // Show preview section
    setupPreview(files);
}

function setupDownload(files) {
    const btn = document.getElementById('downloadBtn');
    btn.style.display = 'block';
    btn.onclick = () => downloadZip(files);
}

async function downloadZip(files) {
    const zip = new JSZip();
    
    Object.entries(files).forEach(([filename, content]) => {
        zip.file(filename, content);
    });
    
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `generated-project-${Date.now()}.zip`;
    a.click();
    URL.revokeObjectURL(url);
    
    showStatus('success', '✅ Project downloaded! Extract the ZIP file and follow the README.md');
}

function loadSavedSettings() {
    const savedKey = localStorage.getItem('ai_api_key');
    const savedProvider = localStorage.getItem('ai_provider');
    
    if (savedKey) document.getElementById('apiKey').value = savedKey;
    if (savedProvider) document.getElementById('aiProvider').value = savedProvider;
    
    document.getElementById('apiKey').addEventListener('change', function() {
        localStorage.setItem('ai_api_key', this.value);
    });
    
    document.getElementById('aiProvider').addEventListener('change', function() {
        localStorage.setItem('ai_provider', this.value);
    });
}

function setupPreview(files) {
    const previewSection = document.getElementById('previewSection');
    const previewTabs = document.getElementById('previewTabs');
    const codeViewer = document.getElementById('codeViewer');
    const livePreview = document.getElementById('livePreview');
    const previewLiveBtn = document.getElementById('previewLiveBtn');
    const copyCodeBtn = document.getElementById('copyCodeBtn');
    
    previewSection.style.display = 'block';
    previewTabs.innerHTML = '';
    
    let currentFile = null;
    let currentContent = '';
    
    // Create tabs for each file
    Object.entries(files).forEach(([filename, content], index) => {
        const tab = document.createElement('div');
        tab.className = 'preview-tab' + (index === 0 ? ' active' : '');
        tab.textContent = filename;
        tab.onclick = () => showFilePreview(filename, content);
        previewTabs.appendChild(tab);
        
        if (index === 0) {
            currentFile = filename;
            currentContent = content;
            showFilePreview(filename, content);
        }
    });
    
    // Check if we can show live preview (web apps)
    const hasHTML = Object.keys(files).some(f => f.endsWith('.html'));
    if (hasHTML && selectedTemplate === 'web' || selectedTemplate === 'api') {
        previewLiveBtn.style.display = 'block';
        previewLiveBtn.onclick = () => showLivePreview(files);
    } else {
        previewLiveBtn.style.display = 'none';
    }
    
    // Copy code button
    copyCodeBtn.onclick = () => {
        navigator.clipboard.writeText(currentContent).then(() => {
            const originalText = copyCodeBtn.textContent;
            copyCodeBtn.textContent = '✅ Copied!';
            setTimeout(() => copyCodeBtn.textContent = originalText, 2000);
        });
    };
    
    function showFilePreview(filename, content) {
        currentFile = filename;
        currentContent = content;
        
        // Update active tab
        document.querySelectorAll('.preview-tab').forEach(tab => {
            tab.classList.toggle('active', tab.textContent === filename);
        });
        
        // Show code
        codeViewer.style.display = 'block';
        livePreview.style.display = 'none';
        codeViewer.innerHTML = `<pre>${escapeHtml(content)}</pre>`;
        
        // Syntax highlighting
        syntaxHighlight(codeViewer, filename);
    }
    
    function showLivePreview(files) {
        codeViewer.style.display = 'none';
        livePreview.style.display = 'block';
        
        // Find HTML file
        const htmlFile = Object.keys(files).find(f => f.endsWith('.html'));
        let htmlContent = files[htmlFile];
        
        // Inject any JS files
        Object.entries(files).forEach(([filename, content]) => {
            if (filename.endsWith('.js') && filename !== 'README.md') {
                htmlContent = htmlContent.replace('</body>', `<script>${content}</script></body>`);
            }
        });
        
        // Create iframe with browser-like header
        livePreview.innerHTML = `
            <div class="iframe-header">
                <div class="iframe-dots">
                    <div class="iframe-dot"></div>
                    <div class="iframe-dot"></div>
                    <div class="iframe-dot"></div>
                </div>
                <span>Live Preview - ${htmlFile}</span>
            </div>
            <iframe id="previewFrame"></iframe>
        `;
        const iframe = document.getElementById('previewFrame');
        const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
        iframeDoc.open();
        iframeDoc.write(htmlContent);
        iframeDoc.close();
    }
}

function escapeHtml(text) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function syntaxHighlight(element, filename) {
    const ext = filename.split('.').pop();
    const keywords = {
        py: /\b(def|class|import|from|if|else|elif|for|while|return|try|except|with|as|None|True|False)\b/g,
        js: /\b(function|const|let|var|if|else|for|while|return|class|import|export|async|await|true|false|null)\b/g,
        html: /(&lt;\/?[\w\s="/.':;#-\/]+&gt;)/g
    };
    
    const colors = {
        py: '#569cd6',
        js: '#c586c0',
        html: '#808080'
    };
    
    if (keywords[ext]) {
        let html = element.innerHTML;
        html = html.replace(keywords[ext], `<span style="color: ${colors[ext]};">$&</span>`);
        html = html.replace(/(["'])(.*?)\1/g, `<span style="color: #ce9178;">$&</span>`);
        html = html.replace(/(#.*$)/gm, `<span style="color: #6a9955;">$1</span>`);
        html = html.replace(/\b(\d+)\b/g, `<span style="color: #b5cea8;">$1</span>`);
        element.innerHTML = html;
    }
}
