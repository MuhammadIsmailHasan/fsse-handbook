/**
 * Web Worker for sandboxed JavaScript execution
 * 
 * This worker executes JavaScript code in an isolated context and captures:
 * - console.log, console.error, console.warn output
 * - Syntax errors and runtime errors
 * - Execution results
 */

// Capture console output
const consoleOutput = [];

// Override console methods to capture output
const originalConsole = {
  log: console.log,
  error: console.error,
  warn: console.warn,
};

console.log = (...args) => {
  consoleOutput.push({
    type: 'log',
    message: args.map(arg => String(arg)).join(' '),
  });
  originalConsole.log(...args);
};

console.error = (...args) => {
  consoleOutput.push({
    type: 'error',
    message: args.map(arg => String(arg)).join(' '),
  });
  originalConsole.error(...args);
};

console.warn = (...args) => {
  consoleOutput.push({
    type: 'warn',
    message: args.map(arg => String(arg)).join(' '),
  });
  originalConsole.warn(...args);
};

// Listen for messages from main thread
self.addEventListener('message', (event) => {
  const { code, id } = event.data;

  // Clear previous console output
  consoleOutput.length = 0;

  try {
    // Execute the code
    // Using indirect eval to execute in global scope
    const result = (0, eval)(code);

    // Send success response
    self.postMessage({
      id,
      success: true,
      output: consoleOutput,
      result: result !== undefined ? String(result) : undefined,
    });
  } catch (error) {
    // Send error response
    self.postMessage({
      id,
      success: false,
      output: consoleOutput,
      error: {
        message: error.message,
        name: error.name,
        stack: error.stack,
        line: error.lineNumber,
        column: error.columnNumber,
      },
    });
  }
});
