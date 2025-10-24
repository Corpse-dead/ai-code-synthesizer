# 🚀 AI Code Synthesizer

**Generate complete, production-ready programs from natural language descriptions!**

A powerful web-based tool that transforms your ideas into working code instantly. Choose between fast template-based generation or AI-powered custom code generation.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![Status](https://img.shields.io/badge/status-production-success.svg)

## ✨ Features

### 🎯 **Dual Generation Modes**
- **Demo Mode** - Instant generation using smart templates (no setup required!)
- **AI Mode** - Custom code generation powered by Llama 3.3 70B, GPT-4, Claude, or Gemini

### 📦 **Supported Project Types**
- 🐍 **Python CLI Tools** - Command-line applications with argparse
- 🌐 **Web Applications** - Static HTML + JavaScript apps
- 🤖 **ML Scripts** - Machine learning models with scikit-learn
- 🌍 **API Clients** - REST API integrations with fetch

### 👁️ **Live Preview**
- **Code Viewer** - Syntax-highlighted code display for all files
- **Live Preview** - Run web apps instantly in an iframe
- **File Browser** - Tabbed interface to view all generated files
- **One-Click Copy** - Copy code to clipboard instantly

### 🎨 **Modern UI**
- Beautiful gradient designs
- Smooth animations and transitions
- Responsive layout
- Professional file display with icons and stats
- 🔒 **100% Client-Side** - All processing happens in your browser
## � Quick Start

### **Option 1: Run Locally**

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/ai-code-synthesizer.git
   cd ai-code-synthesizer
   ```

2. **Start a local server:**
   ```bash
   python -m http.server 8000
   ```

3. **Open in browser:**
   ```
   http://localhost:8000/index-new.html
   ```

### **Option 2: Use Demo Mode (Recommended)**

1. Select **"Demo Mode"** (active by default)
2. Click any example or write your own description
3. Select a template type
4. Click **"Generate Program"**
5. View preview and download ZIP!

### **Option 3: Use AI Mode**

1. Get a **free API key** from [console.groq.com/keys](https://console.groq.com/keys)
2. Click **"AI Mode"**
3. Paste your API key
4. Describe your program
5. Click **"Generate Program"**

## 💡 Usage Examples

### Python CLI Tool
```
Create a Python CLI tool that reads a CSV file, filters rows where 
status equals 'active', and saves filtered data to a new CSV file
```

### Todo List Web App
```
Build a todo list web app with add task, delete task, and mark complete 
functionality. Save tasks to browser localStorage
```

### ML Classifier
```
Create a logistic regression model that trains on CSV data with 2 features 
to predict binary outcomes. Include train/test split
```

### Weather App
```
Create a weather app that fetches data from OpenWeatherMap API and displays 
temperature, humidity, and conditions
```

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **AI Providers:** Groq (Llama 3.3), OpenAI (GPT-4), Anthropic (Claude), Google (Gemini)
- **Libraries:** JSZip for ZIP generation
- **Deployment:** Static hosting (no backend required!)

## 📁 Project Structure

```
ai-code-synthesizer/
├── index-new.html          # Main application interface
├── js/
│   ├── main.js            # Core application logic
│   ├── parser.js          # Specification parser
│   ├── generator.js       # Template-based code generator
│   ├── templates.js       # Code templates library
│   └── ai-generator.js    # AI integration layer
├── README.md
└── .gitignore
```

## 🔑 API Keys

The app supports multiple AI providers:

| Provider | Model | Speed | Cost | Get Key |
|----------|-------|-------|------|---------|
| **Groq** | Llama 3.3 70B | ⚡ Fastest | 🆓 Free | [console.groq.com](https://console.groq.com/keys) |
| OpenAI | GPT-4 | 🐌 Slow | 💰 Paid | [platform.openai.com](https://platform.openai.com/api-keys) |
| Anthropic | Claude 3.5 | 🚀 Fast | 💰 Paid | [console.anthropic.com](https://console.anthropic.com/settings/keys) |
| Google | Gemini Pro | 🚀 Fast | 🆓 Free tier | [makersuite.google.com](https://makersuite.google.com/app/apikey) |

**Recommendation:** Use **Groq** for best results - it's fast, free, and powerful!

## 📄 License

MIT License - feel free to use this project for anything!

## 🌟 Support

If you find this tool useful, please give it a ⭐ on GitHub!

---

**Made with ❤️ by AI**

### 3. Machine Learning Script
- Logistic Regression or Decision Tree
- CSV data loading and preprocessing
- Train/test split and evaluation
- Sample datasets included

## How It Works

1. **Parse** - Extract features, inputs, outputs, and logic from your specification
2. **Generate** - Fill code templates with deterministic logic
3. **Validate** - Run syntax checks and execute unit tests in sandbox
4. **Export** - Download a complete project as ZIP

## Usage

1. Open `index.html` in a modern web browser
2. Enter your program specification in natural language
3. Select a template type (CLI, Web, or ML)
4. Click "Generate Program"
5. Wait for validation (5-15 seconds)
6. Download your complete project

### Example Specifications

**CLI Tool:**
```
Create a Python CLI tool that reads a CSV file, filters rows based on a column value, 
and saves the filtered data to a new CSV file. Use argparse for command-line arguments.
```

**Web App:**
```
Build a simple todo list web application with add, delete, and mark complete 
functionality. Store todos in browser localStorage.
```

**ML Script:**
```
Create a machine learning script that trains a logistic regression model on CSV data 
to predict binary outcomes. Include train/test split and accuracy scoring.
```

## Constraints & Limitations

- **LOC Limit:** 500 lines of code maximum per project
- **No Network Access:** Cannot generate code that makes HTTP requests
- **No Privileged Operations:** Cannot access system files, execute shell commands
- **Bounded Templates:** Only three template types available
- **No Self-Modification:** Cannot alter the synthesizer's own code
- **Deterministic:** Uses template filling, not LLM generation

## Safety Features

The synthesizer automatically rejects specifications containing:
- System-level operations (exec, subprocess, etc.)
- Network operations (HTTP, API calls, etc.)
- Privileged access (sudo, admin, etc.)
- Credentials or secrets
- Database operations
- File deletion or destructive operations

## Technology Stack

- **Frontend:** Vanilla JavaScript, HTML5, CSS3
- **Python Runtime:** Pyodide (Python in WebAssembly)
- **ZIP Creation:** JSZip
- **Execution:** Browser sandbox (no server required)

## Project Structure

```
local-program-synthesizer/
├── index.html              # Main application interface
├── js/
│   ├── app.js             # Main application logic
│   ├── parser.js          # Specification parser
│   ├── generator.js       # Code generator
│   ├── validator.js       # Syntax and test validator
│   └── templates.js       # Code template library
├── README.md
└── DEPLOYMENT.md          # GitHub Pages setup
```

## Generated Project Structure

Each generated project includes:
- **Source code** - Fully functional implementation
- **Unit tests** - Automated test suite
- **README.md** - Documentation and usage instructions
- **Requirements** - Dependencies (for Python projects)
- **Sample data** - Example datasets (for ML projects)

## Browser Compatibility

- Chrome 90+
- Firefox 90+
- Safari 15+
- Edge 90+

Requires modern browser with:
- WebAssembly support
- ES6+ JavaScript
- LocalStorage API

## Development

All code is contained in static files. No build process required.

To modify templates, edit `js/templates.js`.
To adjust validation logic, edit `js/validator.js`.
To change parsing rules, edit `js/parser.js`.

## Performance

- **Parsing:** < 100ms
- **Code Generation:** < 500ms
- **Validation (Python):** 5-15 seconds (Pyodide initialization + execution)
- **Validation (Web):** < 1 second
- **ZIP Export:** < 1 second

## Security

- All execution happens in browser sandbox
- No data transmitted to external servers
- No cookies or tracking
- Generated code is validated before download
- Unsafe operations are rejected at parse time

## License

MIT License - Free to use, modify, and distribute

## Credits

Built with:
- [Pyodide](https://pyodide.org/) - Python in the browser
- [JSZip](https://stuk.github.io/jszip/) - ZIP file generation
- Modern web standards

---

**Made for educational purposes and rapid prototyping**
