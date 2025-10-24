// Code Templates Library
class Templates {
    // Python CLI Template
    cliTemplate(spec) {
        const hasCSV = spec.features.includes('fileIO') && spec.inputs.includes('csv_data');
        
        return `#!/usr/bin/env python3
"""
Generated CLI Tool
Features: ${spec.features.join(', ')}
"""

import argparse
import sys
${hasCSV ? 'import csv' : ''}


def main():
    parser = argparse.ArgumentParser(description='CLI tool for ${spec.logic.join(' and ')}')
    parser.add_argument('input', help='Input file path')
    parser.add_argument('output', help='Output file path')
    ${hasCSV ? "parser.add_argument('--filter-column', default='status', help='Column to filter')\n    parser.add_argument('--filter-value', default='active', help='Value to filter by')" : ''}
    
    args = parser.parse_args()
    
    try:
        process_file(args.input, args.output${hasCSV ? ', args.filter_column, args.filter_value' : ''})
        print(f"Successfully processed {args.input} -> {args.output}")
    except Exception as e:
        print(f"Error: {e}", file=sys.stderr)
        sys.exit(1)


def process_file(input_path, output_path${hasCSV ? ', filter_col, filter_val' : ''}):
    """Process input file and write results to output file."""
    ${hasCSV ? this.csvProcessing() : this.textProcessing()}


${hasCSV ? this.csvHelpers() : ''}
if __name__ == '__main__':
    main()
`;
    }

    csvProcessing() {
        return `with open(input_path, 'r', newline='') as infile:
        reader = csv.DictReader(infile)
        rows = list(reader)
        
        if not rows:
            raise ValueError("Input file is empty")
        
        # Filter rows
        filtered_rows = [row for row in rows if row.get(filter_col) == filter_val]
        
        if not filtered_rows:
            print(f"Warning: No rows matched filter criteria", file=sys.stderr)
            filtered_rows = rows
        
        # Write output
        with open(output_path, 'w', newline='') as outfile:
            if filtered_rows:
                writer = csv.DictWriter(outfile, fieldnames=filtered_rows[0].keys())
                writer.writeheader()
                writer.writerows(filtered_rows)`;
    }

    textProcessing() {
        return `with open(input_path, 'r') as infile:
        content = infile.read()
    
    # Process content
    processed = content.strip().upper()
    
    with open(output_path, 'w') as outfile:
        outfile.write(processed)`;
    }

    csvHelpers() {
        return `
def validate_csv(filepath):
    """Validate CSV file format."""
    with open(filepath, 'r') as f:
        reader = csv.reader(f)
        try:
            next(reader)
            return True
        except StopIteration:
            return False
`;
    }

    cliTests(spec) {
        const hasCSV = spec.features.includes('fileIO') && spec.inputs.includes('csv_data');
        
        return `"""Unit tests for CLI tool"""
import unittest
import os
import tempfile
${hasCSV ? 'import csv' : ''}
from main import process_file


class TestCLI(unittest.TestCase):
    
    def setUp(self):
        self.test_dir = tempfile.mkdtemp()
        self.input_file = os.path.join(self.test_dir, 'input.${hasCSV ? 'csv' : 'txt'}')
        self.output_file = os.path.join(self.test_dir, 'output.${hasCSV ? 'csv' : 'txt'}')
    
    def test_process_file(self):
        """Test basic file processing."""
        ${hasCSV ? this.csvTestData() : this.textTestData()}
        
        ${hasCSV ? "process_file(self.input_file, self.output_file, 'status', 'active')" : 'process_file(self.input_file, self.output_file)'}
        
        self.assertTrue(os.path.exists(self.output_file))
        
        ${hasCSV ? this.csvTestAssert() : this.textTestAssert()}
    
    def tearDown(self):
        if os.path.exists(self.input_file):
            os.remove(self.input_file)
        if os.path.exists(self.output_file):
            os.remove(self.output_file)
        os.rmdir(self.test_dir)


if __name__ == '__main__':
    unittest.main()
`;
    }

    csvTestData() {
        return `with open(self.input_file, 'w', newline='') as f:
            writer = csv.DictWriter(f, fieldnames=['id', 'status', 'value'])
            writer.writeheader()
            writer.writerows([
                {'id': '1', 'status': 'active', 'value': '100'},
                {'id': '2', 'status': 'inactive', 'value': '200'},
                {'id': '3', 'status': 'active', 'value': '300'}
            ])`;
    }

    textTestData() {
        return `with open(self.input_file, 'w') as f:
            f.write('test content')`;
    }

    csvTestAssert() {
        return `with open(self.output_file, 'r') as f:
            reader = csv.DictReader(f)
            rows = list(reader)
            self.assertEqual(len(rows), 2)  # Only active rows`;
    }

    textTestAssert() {
        return `with open(self.output_file, 'r') as f:
            content = f.read()
            self.assertEqual(content, 'TEST CONTENT')`;
    }

    // Web App Templates
    webHTMLTemplate(spec) {
        const isTodo = spec.features.includes('web') && /todo/i.test(spec.logic.join(' '));
        
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${isTodo ? 'Todo List' : 'Web Application'}</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>${isTodo ? '📝 Todo List' : '🌐 Web Application'}</h1>
        ${isTodo ? this.todoHTML() : this.genericWebHTML()}
    </div>
    <script src="app.js"></script>
</body>
</html>
`;
    }

    todoHTML() {
        return `
        <div class="input-section">
            <input type="text" id="todoInput" placeholder="Enter a new task...">
            <button id="addBtn">Add</button>
        </div>
        <ul id="todoList"></ul>`;
    }

    genericWebHTML() {
        return `
        <div class="input-section">
            <input type="text" id="userInput" placeholder="Enter data...">
            <button id="processBtn">Process</button>
        </div>
        <div id="output"></div>`;
    }

    webJSTemplate(spec) {
        const isTodo = spec.features.includes('web') && /todo/i.test(spec.logic.join(' '));
        
        if (isTodo) {
            return this.todoJS();
        } else {
            return this.genericWebJS();
        }
    }

    todoJS() {
        return `// Todo List Application
class TodoApp {
    constructor() {
        this.todos = this.loadTodos();
        this.init();
    }

    init() {
        this.renderTodos();
        
        document.getElementById('addBtn').addEventListener('click', () => this.addTodo());
        document.getElementById('todoInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });
    }

    addTodo() {
        const input = document.getElementById('todoInput');
        const text = input.value.trim();
        
        if (!text) return;
        
        this.todos.push({
            id: Date.now(),
            text: text,
            completed: false
        });
        
        input.value = '';
        this.saveTodos();
        this.renderTodos();
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.renderTodos();
        }
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveTodos();
        this.renderTodos();
    }

    renderTodos() {
        const list = document.getElementById('todoList');
        list.innerHTML = '';
        
        this.todos.forEach(todo => {
            const li = document.createElement('li');
            li.className = todo.completed ? 'completed' : '';
            li.innerHTML = \`
                <span onclick="app.toggleTodo(\${todo.id})">\${todo.text}</span>
                <button onclick="app.deleteTodo(\${todo.id})">Delete</button>
            \`;
            list.appendChild(li);
        });
    }

    saveTodos() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    loadTodos() {
        const stored = localStorage.getItem('todos');
        return stored ? JSON.parse(stored) : [];
    }
}

const app = new TodoApp();
`;
    }

    genericWebJS() {
        return `// Web Application
document.getElementById('processBtn').addEventListener('click', processInput);

function processInput() {
    const input = document.getElementById('userInput').value;
    const output = document.getElementById('output');
    
    if (!input.trim()) {
        output.textContent = 'Please enter some data';
        return;
    }
    
    // Process input
    const result = input.toUpperCase();
    output.textContent = 'Result: ' + result;
}
`;
    }

    webCSSTemplate() {
        return `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f5f5f5;
    padding: 20px;
}

.container {
    max-width: 600px;
    margin: 0 auto;
    background: white;
    padding: 30px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

h1 {
    margin-bottom: 20px;
    color: #333;
}

.input-section {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}

input {
    flex: 1;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 14px;
}

button {
    padding: 10px 20px;
    background: #4CAF50;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

button:hover {
    background: #45a049;
}

ul {
    list-style: none;
}

li {
    padding: 12px;
    background: #f9f9f9;
    margin-bottom: 8px;
    border-radius: 4px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

li.completed span {
    text-decoration: line-through;
    color: #999;
}

li button {
    padding: 5px 12px;
    background: #f44336;
    font-size: 12px;
}

#output {
    padding: 15px;
    background: #e8f5e9;
    border-radius: 4px;
    min-height: 50px;
}
`;
    }

    webTests() {
        return `<!DOCTYPE html>
<html>
<head>
    <title>Tests</title>
    <style>
        body { font-family: Arial; padding: 20px; }
        .pass { color: green; }
        .fail { color: red; }
    </style>
</head>
<body>
    <h1>Test Results</h1>
    <div id="results"></div>
    <script src="app.js"></script>
    <script>
        const results = document.getElementById('results');
        
        function test(name, fn) {
            try {
                fn();
                results.innerHTML += \`<p class="pass">✓ \${name}</p>\`;
            } catch (e) {
                results.innerHTML += \`<p class="fail">✗ \${name}: \${e.message}</p>\`;
            }
        }
        
        // Run tests
        test('App initializes', () => {
            if (!window.app && typeof processInput !== 'function') {
                throw new Error('App not initialized');
            }
        });
        
        results.innerHTML += '<p>Tests completed</p>';
    </script>
</body>
</html>
`;
    }

    // ML Template
    mlTemplate(spec) {
        const isDecisionTree = /decision tree/i.test(spec.logic.join(' '));
        
        return `#!/usr/bin/env python3
"""
Machine Learning Model
Type: ${isDecisionTree ? 'Decision Tree' : 'Logistic Regression'}
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.${isDecisionTree ? 'tree import DecisionTreeClassifier' : 'linear_model import LogisticRegression'}
from sklearn.metrics import accuracy_score, classification_report


def load_data(filepath):
    """Load CSV data."""
    df = pd.read_csv(filepath)
    return df


def prepare_data(df, target_column='target'):
    """Prepare features and target."""
    X = df.drop(target_column, axis=1)
    y = df[target_column]
    return X, y


def train_model(X_train, y_train):
    """Train the model."""
    model = ${isDecisionTree ? 'DecisionTreeClassifier(max_depth=5, random_state=42)' : 'LogisticRegression(random_state=42, max_iter=1000)'}
    model.fit(X_train, y_train)
    return model


def evaluate_model(model, X_test, y_test):
    """Evaluate model performance."""
    predictions = model.predict(X_test)
    accuracy = accuracy_score(y_test, predictions)
    report = classification_report(y_test, predictions)
    return accuracy, report


def main():
    # Load data
    df = load_data('sample_data.csv')
    print(f"Loaded {len(df)} samples")
    
    # Prepare data
    X, y = prepare_data(df)
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    
    # Train model
    print("Training model...")
    model = train_model(X_train, y_train)
    
    # Evaluate
    accuracy, report = evaluate_model(model, X_test, y_test)
    print(f"\\nAccuracy: {accuracy:.2f}")
    print("\\nClassification Report:")
    print(report)
    
    return model


if __name__ == '__main__':
    model = main()
`;
    }

    mlTests() {
        return `"""Unit tests for ML model"""
import unittest
import pandas as pd
import numpy as np
from model import prepare_data, train_model, evaluate_model


class TestMLModel(unittest.TestCase):
    
    def setUp(self):
        # Create sample data
        np.random.seed(42)
        self.df = pd.DataFrame({
            'feature1': np.random.rand(100),
            'feature2': np.random.rand(100),
            'target': np.random.randint(0, 2, 100)
        })
    
    def test_prepare_data(self):
        """Test data preparation."""
        X, y = prepare_data(self.df)
        self.assertEqual(len(X), 100)
        self.assertEqual(len(y), 100)
        self.assertEqual(X.shape[1], 2)
    
    def test_train_model(self):
        """Test model training."""
        X, y = prepare_data(self.df)
        model = train_model(X, y)
        self.assertIsNotNone(model)
        
        # Test prediction
        predictions = model.predict(X[:5])
        self.assertEqual(len(predictions), 5)
    
    def test_evaluate_model(self):
        """Test model evaluation."""
        X, y = prepare_data(self.df)
        model = train_model(X[:80], y[:80])
        accuracy, report = evaluate_model(model, X[80:], y[80:])
        self.assertGreaterEqual(accuracy, 0.0)
        self.assertLessEqual(accuracy, 1.0)


if __name__ == '__main__':
    unittest.main()
`;
    }

    sampleCSV() {
        return `feature1,feature2,target
0.5,0.3,0
0.8,0.7,1
0.2,0.4,0
0.9,0.8,1
0.3,0.2,0
0.7,0.9,1
0.4,0.3,0
0.6,0.8,1
0.1,0.2,0
0.95,0.85,1
0.45,0.35,0
0.75,0.75,1
0.25,0.25,0
0.85,0.9,1
0.35,0.3,0
0.65,0.7,1
0.15,0.15,0
0.88,0.82,1
0.42,0.38,0
0.78,0.88,1
`;
    }

    // API Client Templates
    apiHTMLTemplate(spec) {
        const isWeather = /weather/i.test(spec.logic.join(' '));
        
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${isWeather ? 'Weather App' : 'API Client'}</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>${isWeather ? '🌤️ Weather Dashboard' : '🌍 API Data Viewer'}</h1>
        
        <div class="input-section">
            <input type="text" id="searchInput" placeholder="${isWeather ? 'Enter city name...' : 'Enter search term...'}">
            <button id="fetchBtn">Fetch Data</button>
        </div>
        
        <div id="loading" class="loading" style="display:none;">
            <div class="spinner"></div>
            <p>Loading data...</p>
        </div>
        
        <div id="error" class="error" style="display:none;"></div>
        
        <div id="results" class="results"></div>
    </div>
    
    <script src="app.js"></script>
</body>
</html>
`;
    }

    apiJSTemplate(spec) {
        const isWeather = /weather/i.test(spec.logic.join(' '));
        
        if (isWeather) {
            return this.weatherAPIJS();
        } else {
            return this.genericAPIJS();
        }
    }

    weatherAPIJS() {
        return `// Weather API Client
const API_KEY = 'demo'; // Replace with actual API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const searchInput = document.getElementById('searchInput');
const fetchBtn = document.getElementById('fetchBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const results = document.getElementById('results');

fetchBtn.addEventListener('click', fetchWeather);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') fetchWeather();
});

async function fetchWeather() {
    const city = searchInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    showLoading();
    hideError();
    results.innerHTML = '';
    
    try {
        // Using a public weather API (OpenWeatherMap)
        const response = await fetch(\`\${API_URL}?q=\${encodeURIComponent(city)}&appid=\${API_KEY}&units=metric\`);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found');
            } else if (response.status === 401) {
                throw new Error('Invalid API key');
            } else {
                throw new Error(\`HTTP error! status: \${response.status}\`);
            }
        }
        
        const data = await response.json();
        displayWeather(data);
        
    } catch (err) {
        showError(\`Error: \${err.message}\`);
    } finally {
        hideLoading();
    }
}

function displayWeather(data) {
    const temp = Math.round(data.main.temp);
    const feelsLike = Math.round(data.main.feels_like);
    const description = data.weather[0].description;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;
    
    results.innerHTML = \`
        <div class="weather-card">
            <h2>\${data.name}, \${data.sys.country}</h2>
            <div class="temp">\${temp}°C</div>
            <div class="description">\${description}</div>
            <div class="details">
                <div class="detail-item">
                    <strong>Feels like:</strong> \${feelsLike}°C
                </div>
                <div class="detail-item">
                    <strong>Humidity:</strong> \${humidity}%
                </div>
                <div class="detail-item">
                    <strong>Wind:</strong> \${windSpeed} m/s
                </div>
            </div>
        </div>
    \`;
}

function showLoading() {
    loading.style.display = 'block';
}

function hideLoading() {
    loading.style.display = 'none';
}

function showError(message) {
    error.textContent = message;
    error.style.display = 'block';
}

function hideError() {
    error.style.display = 'none';
}
`;
    }

    genericAPIJS() {
        return `// Generic API Client
const searchInput = document.getElementById('searchInput');
const fetchBtn = document.getElementById('fetchBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const results = document.getElementById('results');

// Using JSONPlaceholder as demo API
const API_URL = 'https://jsonplaceholder.typicode.com/users';

fetchBtn.addEventListener('click', fetchData);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') fetchData();
});

async function fetchData() {
    showLoading();
    hideError();
    results.innerHTML = '';
    
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(\`HTTP error! status: \${response.status}\`);
        }
        
        const data = await response.json();
        displayData(data);
        
    } catch (err) {
        showError(\`Error: \${err.message}\`);
    } finally {
        hideLoading();
    }
}

function displayData(items) {
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    let filteredItems = items;
    if (searchTerm) {
        filteredItems = items.filter(item => 
            JSON.stringify(item).toLowerCase().includes(searchTerm)
        );
    }
    
    if (filteredItems.length === 0) {
        results.innerHTML = '<p class="no-results">No results found</p>';
        return;
    }
    
    results.innerHTML = filteredItems.map(item => \`
        <div class="data-card">
            <h3>\${item.name || item.title || 'Item'}</h3>
            <pre>\${JSON.stringify(item, null, 2)}</pre>
        </div>
    \`).join('');
}

function showLoading() {
    loading.style.display = 'block';
}

function hideLoading() {
    loading.style.display = 'none';
}

function showError(message) {
    error.textContent = message;
    error.style.display = 'block';
}

function hideError() {
    error.style.display = 'none';
}

// Auto-load data on page load
window.addEventListener('DOMContentLoaded', fetchData);
`;
    }

    apiCSSTemplate() {
        return `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    padding: 20px;
}

.container {
    max-width: 800px;
    margin: 0 auto;
    background: white;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

h1 {
    margin-bottom: 25px;
    color: #333;
    text-align: center;
}

.input-section {
    display: flex;
    gap: 10px;
    margin-bottom: 25px;
}

input {
    flex: 1;
    padding: 12px;
    border: 2px solid #ddd;
    border-radius: 6px;
    font-size: 16px;
    transition: border-color 0.3s;
}

input:focus {
    outline: none;
    border-color: #667eea;
}

button {
    padding: 12px 30px;
    background: #667eea;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 16px;
    font-weight: 600;
    transition: background 0.3s;
}

button:hover {
    background: #5568d3;
}

.loading {
    text-align: center;
    padding: 30px;
    color: #666;
}

.spinner {
    border: 4px solid #f3f3f3;
    border-top: 4px solid #667eea;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    animation: spin 1s linear infinite;
    margin: 0 auto 15px;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

.error {
    padding: 15px;
    background: #fee;
    color: #c33;
    border-radius: 6px;
    margin-bottom: 20px;
    border: 1px solid #fcc;
}

.results {
    margin-top: 20px;
}

.weather-card {
    text-align: center;
    padding: 30px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 12px;
}

.weather-card h2 {
    margin-bottom: 20px;
    color: white;
}

.temp {
    font-size: 64px;
    font-weight: bold;
    margin: 20px 0;
}

.description {
    font-size: 24px;
    margin-bottom: 30px;
    text-transform: capitalize;
}

.details {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 15px;
    margin-top: 30px;
}

.detail-item {
    background: rgba(255,255,255,0.2);
    padding: 15px;
    border-radius: 8px;
}

.data-card {
    background: #f9f9f9;
    padding: 20px;
    border-radius: 8px;
    margin-bottom: 15px;
    border: 1px solid #ddd;
}

.data-card h3 {
    color: #667eea;
    margin-bottom: 10px;
}

pre {
    background: #f5f5f5;
    padding: 15px;
    border-radius: 6px;
    overflow-x: auto;
    font-size: 13px;
    border: 1px solid #e0e0e0;
}

.no-results {
    text-align: center;
    padding: 40px;
    color: #999;
}
`;
    }
}
