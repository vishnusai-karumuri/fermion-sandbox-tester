'use client';

import { useState } from 'react';
import Editor from '@monaco-editor/react';

const LANGUAGES = [
  {
    value: 'javascript',
    label: 'JavaScript',
    defaultCode: `// Welcome to Fermion Code Sandbox!
// Try running some JavaScript code

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log("Fibonacci of 10:", fibonacci(10));
console.log("Hello, Fermion!");`
  },
  {
    value: 'python',
    label: 'Python',
    defaultCode: `# Welcome to Fermion Code Sandbox!
# Try running some Python code

def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print("Fibonacci of 10:", fibonacci(10))
print("Hello, Fermion!")`
  },
  {
    value: 'java',
    label: 'Java',
    defaultCode: `public class Main {
    public static void main(String[] args) {
        // Welcome to Fermion Code Sandbox!

        System.out.println("Fibonacci of 10: " + fibonacci(10));
        System.out.println("Hello, Fermion!");
    }

    public static int fibonacci(int n) {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
}`
  },
  {
    value: 'cpp',
    label: 'C++',
    defaultCode: `#include <iostream>

// Welcome to Fermion Code Sandbox!

int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    std::cout << "Fibonacci of 10: " << fibonacci(10) << std::endl;
    std::cout << "Hello, Fermion!" << std::endl;
    return 0;
}`
  },
  {
    value: 'go',
    label: 'Go',
    defaultCode: `package main

import "fmt"

// Welcome to Fermion Code Sandbox!

func fibonacci(n int) int {
    if n <= 1 {
        return n
    }
    return fibonacci(n-1) + fibonacci(n-2)
}

func main() {
    fmt.Println("Fibonacci of 10:", fibonacci(10))
    fmt.Println("Hello, Fermion!")
}`
  },
  {
    value: 'rust',
    label: 'Rust',
    defaultCode: `// Welcome to Fermion Code Sandbox!

fn fibonacci(n: i32) -> i32 {
    if n <= 1 {
        return n;
    }
    fibonacci(n - 1) + fibonacci(n - 2)
}

fn main() {
    println!("Fibonacci of 10: {}", fibonacci(10));
    println!("Hello, Fermion!");
}`
  },
];

export default function Home() {
  const [code, setCode] = useState(LANGUAGES[0].defaultCode);
  const [language, setLanguage] = useState(LANGUAGES[0].value);
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLanguageChange = (newLanguage: string) => {
    const langConfig = LANGUAGES.find(lang => lang.value === newLanguage);
    if (langConfig) {
      setLanguage(newLanguage);
      setCode(langConfig.defaultCode);
      setOutput('');
    }
  };

  const executeCode = async () => {
    setIsLoading(true);
    setOutput('Executing code...');

    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          language,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const modeIndicator = data.mode === 'simulation' ? '\n🔧 Simulation Mode (configure FERMION_API_KEY for real execution)' : '';
        setOutput(`✅ Code executed successfully!${modeIndicator}\n\n📝 Output:\n${data.output}\n\n⏱️ Execution time: ${data.executionTime || 'N/A'}ms`);
      } else {
        setOutput(`❌ Execution failed:\n${data.message || data.error}`);
      }
    } catch (error) {
      setOutput(`❌ Network error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Fermion Code Sandbox Tester
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Test your code with Fermion's secure coding sandbox
          </p>
        </div>

        {/* Main Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Code Editor Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Code Editor
                </h2>
                <select
                  value={language}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.value} value={lang.value}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="h-96">
              <Editor
                height="100%"
                language={language}
                value={code}
                onChange={(value) => setCode(value || '')}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: 'on',
                  roundedSelection: false,
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                }}
              />
            </div>

            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={executeCode}
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
              >
                {isLoading ? 'Executing...' : 'Execute Code'}
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Output
              </h2>
            </div>

            <div className="p-4 h-96 overflow-auto">
              <pre className="text-sm text-gray-800 dark:text-gray-200 font-mono whitespace-pre-wrap">
                {output || 'Output will appear here after execution...'}
              </pre>
            </div>
          </div>
        </div>

        {/* Quick Start Guide */}
        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            🚀 Quick Start Guide
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700 dark:text-gray-300">
            <div>
              <h4 className="font-medium mb-2">1. Select Language</h4>
              <p>Choose your preferred programming language from the dropdown.</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">2. Write Code</h4>
              <p>Use the Monaco editor to write your code. Syntax highlighting is included.</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">3. Execute</h4>
              <p>Click "Execute Code" to run your code in Fermion's secure sandbox.</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">4. View Results</h4>
              <p>See the output and execution time in the results panel.</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 dark:text-gray-400">
          <p>
            Learn more about Fermion at{' '}
            <a
              href="https://docs.fermion.app/coding-sandbox/introduction"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              docs.fermion.app
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
