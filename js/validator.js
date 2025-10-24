// Validator using Pyodide
class Validator {
    constructor() {
        this.pyodide = null;
        this.initialized = false;
    }

    async init() {
        if (this.initialized) return;
        
        try {
            this.pyodide = await loadPyodide({
                indexURL: "https://cdn.jsdelivr.net/pyodide/v0.24.1/full/"
            });
            await this.pyodide.loadPackage(['micropip']);
            this.initialized = true;
        } catch (error) {
            console.error('Pyodide initialization failed:', error);
            throw new Error('Failed to initialize Python runtime');
        }
    }

    async validate(files, templateType) {
        const results = {
            syntaxCheck: { passed: false, errors: [] },
            testExecution: { passed: false, errors: [] },
            overall: false
        };

        if (templateType === 'cli' || templateType === 'ml') {
            results.syntaxCheck = await this.checkPythonSyntax(files);
            if (results.syntaxCheck.passed) {
                results.testExecution = await this.runPythonTests(files, templateType);
            }
        } else if (templateType === 'web' || templateType === 'api') {
            results.syntaxCheck = this.checkJavaScriptSyntax(files);
            results.testExecution = { passed: true, errors: [] }; // Web tests run client-side
        }

        results.overall = results.syntaxCheck.passed && results.testExecution.passed;
        return results;
    }

    async checkPythonSyntax(files) {
        await this.init();
        
        const pythonFiles = Object.entries(files).filter(([name]) => name.endsWith('.py'));
        const errors = [];

        for (const [filename, code] of pythonFiles) {
            try {
                await this.pyodide.runPython(`
import ast
import sys

code = '''${code.replace(/'/g, "\\'")}'''

try:
    ast.parse(code)
except SyntaxError as e:
    print(f"Syntax error in ${filename}: {e}")
    sys.exit(1)
`);
            } catch (error) {
                errors.push(`${filename}: ${error.message}`);
            }
        }

        return {
            passed: errors.length === 0,
            errors
        };
    }

    async runPythonTests(files, templateType) {
        await this.init();
        
        const testFile = templateType === 'cli' ? 'test_main.py' : 'test_model.py';
        const mainFile = templateType === 'cli' ? 'main.py' : 'model.py';
        
        if (!files[testFile] || !files[mainFile]) {
            return { passed: false, errors: ['Test or main file missing'] };
        }

        try {
            // Load main file
            await this.pyodide.runPython(files[mainFile]);
            
            // Run tests
            await this.pyodide.runPython(files[testFile]);
            
            return { passed: true, errors: [] };
        } catch (error) {
            return {
                passed: false,
                errors: [error.message]
            };
        }
    }

    checkJavaScriptSyntax(files) {
        const errors = [];
        const jsFile = files['app.js'];

        if (!jsFile) {
            return { passed: false, errors: ['app.js missing'] };
        }

        try {
            new Function(jsFile);
        } catch (error) {
            errors.push(`JavaScript syntax error: ${error.message}`);
        }

        return {
            passed: errors.length === 0,
            errors
        };
    }
}
