// Main Application Logic
let selectedTemplate = null;
let parser, generator, validator, aiGenerator;

// Initialize after DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize classes
    parser = new SpecParser();
    generator = new CodeGenerator();
    validator = new Validator();
    aiGenerator = new AIGenerator();

    // Examples
    const examples = {
        cli: "Create a Python CLI tool that reads a CSV file, filters rows based on a column value, and saves the filtered data to a new CSV file. Use argparse for command-line arguments.",
        web: "Build a simple todo list web application with add, delete, and mark complete functionality. Store todos in browser localStorage.",
        ml: "Create a machine learning script that trains a logistic regression model on CSV data to predict binary outcomes. Include train/test split and accuracy scoring.",
        api: "Create a web app that fetches weather data from a public API and displays current temperature, conditions, and forecast. Include error handling for network issues."
    };

    // Template selection
    document.querySelectorAll('.template-card').forEach(card => {
        card.addEventListener('click', function() {
            document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            selectedTemplate = this.dataset.template;
        });
    });

    // AI Configuration
    const useAICheckbox = document.getElementById('useAI');
    const aiConfig = document.getElementById('aiConfig');
    const apiKeyInput = document.getElementById('apiKey');
    const aiProviderSelect = document.getElementById('aiProvider');

    if (useAICheckbox) {
        useAICheckbox.addEventListener('change', function() {
            aiConfig.style.display = this.checked ? 'block' : 'none';
        });
    }

    // Load saved credentials
    if (localStorage.getItem('ai_api_key')) {
        apiKeyInput.value = localStorage.getItem('ai_api_key');
    }
    if (localStorage.getItem('ai_provider')) {
        aiProviderSelect.value = localStorage.getItem('ai_provider');
    }

    if (apiKeyInput) {
        apiKeyInput.addEventListener('change', function() {
            aiGenerator.setCredentials(aiProviderSelect.value, this.value);
        });
    }

    if (aiProviderSelect) {
        aiProviderSelect.addEventListener('change', function() {
            aiGenerator.setCredentials(this.value, apiKeyInput.value);
        });
    }

    // Example links
    document.querySelectorAll('.example-link').forEach(link => {
        link.addEventListener('click', function() {
            const exampleType = this.dataset.example;
            document.getElementById('spec').value = examples[exampleType];
            
            // Auto-select corresponding template
            document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));
            const card = document.querySelector(`[data-template="${exampleType}"]`);
            if (card) {
                card.classList.add('selected');
                selectedTemplate = exampleType;
            }
        });
    });

    // Generate button event listener
    initializeGenerateButton();
});

// Generate button initialization
function initializeGenerateButton() {
    const generateBtn = document.getElementById('generateBtn');
    
    if (!generateBtn) {
        console.error('Generate button not found');
        return;
    }

    generateBtn.addEventListener('click', async function() {
        const spec = document.getElementById('spec').value.trim();
        
        if (!spec) {
            alert('Please enter a program specification');
            return;
        }
        
        if (!selectedTemplate) {
            alert('Please select a template type');
            return;
        }

        const btn = this;
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner"></span>Generating...';
        
        showStatus('processing', 'Starting generation...');
        
        try {
            const useAI = document.getElementById('useAI') && document.getElementById('useAI').checked;
            let generatedFiles;
            
            if (useAI) {
                // AI-powered generation
                const apiKey = document.getElementById('apiKey').value.trim();
                if (!apiKey) {
                    throw new Error('Please enter your API key to use AI generation');
                }
                
                showStatus('processing', '🤖 AI is generating your code... This may take 10-30 seconds.');
                generatedFiles = await aiGenerator.generateCode(spec, selectedTemplate);
                
            } else {
                // Template-based generation
                showStatus('processing', 'Parsing specification...');
                const parsedSpec = parser.parse(spec);
                
                if (!parsedSpec.safetyCheck.safe) {
                    throw new Error(parsedSpec.safetyCheck.reason);
                }
                
                showStatus('processing', 'Generating code from template...');
                generatedFiles = generator.generate(parsedSpec, selectedTemplate);
            }
            
            // Validate
            const skipValidation = document.getElementById('skipValidation') && document.getElementById('skipValidation').checked;
            
            if (!skipValidation) {
                showStatus('processing', 'Running validation checks... (This may take 5-15 seconds)');
                
                try {
                    const validationResults = await validator.validate(generatedFiles, selectedTemplate);
                    
                    if (!validationResults.overall) {
                        const errorMsg = [
                            ...validationResults.syntaxCheck.errors,
                            ...validationResults.testExecution.errors
                        ].join('\n');
                        
                        // Show warning but still allow download
                        showStatus('error', `⚠️ Validation warnings:\n${errorMsg}\n\nYou can still download the code, but it may need fixes.`);
                    } else {
                        showStatus('success', '✅ Project generated and validated successfully!');
                    }
                } catch (validationError) {
                    console.warn('Validation failed:', validationError);
                    showStatus('success', '✅ Project generated! (Validation skipped due to: ' + validationError.message + ')');
                }
            } else {
                showStatus('success', '✅ Project generated successfully! (Validation skipped)');
            }
            displayFiles(generatedFiles);
            
            // Enable download
            const downloadBtn = document.getElementById('downloadBtn');
            downloadBtn.style.display = 'block';
            downloadBtn.onclick = () => downloadZip(generatedFiles);
            
        } catch (error) {
            showStatus('error', `❌ Error: ${error.message}`);
            console.error('Generation error:', error);
        } finally {
            btn.disabled = false;
            btn.innerHTML = 'Generate Program';
        }
    });
}

function showStatus(type, message) {
    const output = document.getElementById('output');
    const status = document.getElementById('status');
    
    if (!output || !status) return;
    
    output.style.display = 'block';
    status.className = `status ${type}`;
    status.innerHTML = message.replace(/\n/g, '<br>');
}

function displayFiles(files) {
    const fileList = document.getElementById('fileList');
    fileList.innerHTML = '<h3 style="margin-bottom: 10px; color: #333;">Generated Files:</h3>';
    
    Object.entries(files).forEach(([filename, content]) => {
        const lines = content.split('\n').length;
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        fileItem.innerHTML = `<strong>${filename}</strong> - ${lines} lines`;
        fileList.appendChild(fileItem);
    });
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
}
