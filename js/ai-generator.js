// AI-Powered Code Generator
class AIGenerator {
    constructor() {
        this.apiKey = localStorage.getItem('ai_api_key') || '';
        this.provider = localStorage.getItem('ai_provider') || 'openai';
    }

    setCredentials(provider, apiKey) {
        this.provider = provider;
        this.apiKey = apiKey;
        localStorage.setItem('ai_api_key', apiKey);
        localStorage.setItem('ai_provider', provider);
    }

    async generateCode(spec, templateType) {
        if (!this.apiKey) {
            throw new Error('API key not configured');
        }

        const prompt = this.buildPrompt(spec, templateType);
        
        try {
            const response = await this.callAI(prompt);
            return this.parseResponse(response, templateType);
        } catch (error) {
            console.error('AI Generation failed:', error);
            throw new Error(`AI Generation failed: ${error.message}`);
        }
    }

    buildPrompt(spec, templateType) {
        const templates = {
            cli: 'Python CLI tool using argparse',
            web: 'Static HTML + JavaScript web application',
            ml: 'Python ML script with scikit-learn',
            api: 'JavaScript web app with fetch API'
        };

        return `You are a code generation assistant. Generate a complete, working ${templates[templateType]} based on this specification:

"${spec}"

Requirements:
- Generate production-ready code with error handling
- Include comprehensive unit tests
- Keep total LOC under 500
- Follow best practices and conventions
- Include helpful comments

${this.getTemplateInstructions(templateType)}

Return ONLY valid JSON in this exact format:
{
  "files": {
    "filename1.ext": "file content here",
    "filename2.ext": "file content here"
  }
}

Do not include markdown code blocks or any other text. Only return the JSON object.`;
    }

    getTemplateInstructions(type) {
        switch(type) {
            case 'cli':
                return `Generate these files:
- main.py: Main CLI script with argparse
- test_main.py: Unit tests using unittest
- README.md: Usage instructions
- requirements.txt: Dependencies`;
            
            case 'web':
                return `Generate these files:
- index.html: Complete HTML structure
- app.js: JavaScript logic
- style.css: Styling
- README.md: Usage instructions`;
            
            case 'ml':
                return `Generate these files:
- model.py: ML model with train/test
- test_model.py: Unit tests
- sample_data.csv: Sample dataset
- README.md: Usage instructions
- requirements.txt: Dependencies (scikit-learn, pandas, numpy)`;
            
            case 'api':
                return `Generate these files:
- index.html: Complete HTML with input fields
- app.js: Fetch API implementation with error handling
- style.css: Modern styling
- README.md: Usage and API details`;
            
            default:
                return '';
        }
    }

    async callAI(prompt) {
        switch(this.provider) {
            case 'openai':
                return await this.callOpenAI(prompt);
            case 'anthropic':
                return await this.callAnthropic(prompt);
            case 'gemini':
                return await this.callGemini(prompt);
            case 'groq':
                return await this.callGroq(prompt);
            default:
                throw new Error('Unsupported AI provider');
        }
    }

    async callOpenAI(prompt) {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-4-turbo-preview',
                messages: [
                    { role: 'system', content: 'You are a code generation expert. Always return valid JSON.' },
                    { role: 'user', content: prompt }
                ],
                temperature: 0.3,
                response_format: { type: 'json_object' }
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || `HTTP ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;
    }

    async callAnthropic(prompt) {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': this.apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: 'claude-3-5-sonnet-20241022',
                max_tokens: 4096,
                messages: [
                    { role: 'user', content: prompt }
                ]
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || `HTTP ${response.status}`);
        }

        const data = await response.json();
        return data.content[0].text;
    }

    async callGemini(prompt) {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${this.apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: prompt }]
                }],
                generationConfig: {
                    temperature: 0.3,
                    topP: 0.8,
                    topK: 40
                }
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || `HTTP ${response.status}`);
        }

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    }

    async callGroq(prompt) {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: [
                    { role: 'system', content: 'You are a code generation expert. Always return valid JSON.' },
                    { role: 'user', content: prompt }
                ],
                temperature: 0.3,
                max_tokens: 8000
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || `HTTP ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;
    }

    parseResponse(response, templateType) {
        try {
            // Try to parse as JSON directly
            let parsed = JSON.parse(response);
            
            // If the response is wrapped, unwrap it
            if (parsed.files) {
                return parsed.files;
            }
            
            return parsed;
        } catch (e) {
            // Try to extract JSON from markdown code blocks
            const jsonMatch = response.match(/```json\n?([\s\S]*?)\n?```/);
            if (jsonMatch) {
                const parsed = JSON.parse(jsonMatch[1]);
                return parsed.files || parsed;
            }
            
            // Try to extract JSON from the response
            const objectMatch = response.match(/\{[\s\S]*\}/);
            if (objectMatch) {
                const parsed = JSON.parse(objectMatch[0]);
                return parsed.files || parsed;
            }
            
            throw new Error('Could not parse AI response as JSON');
        }
    }
}
