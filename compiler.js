const functionDefinitions = {};

const functions = {
    'add': 'add(a, b) - Adds two numbers',
    'subtract': 'subtract(a, b) - Subtracts b from a',
    'multiply': 'multiply(a, b) - Multiplies a by b',
    'divide': 'divide(a, b) - Divides a by b (checks for division by zero)',
    'modulo': 'modulo(a, b) - Returns a modulo b',
    'power': 'power(base, exponent) - Raises base to exponent',
    'square': 'square(num) - Returns num squared',
    'cube': 'cube(num) - Returns num cubed',
    'factorial': 'factorial(n) - Calculates factorial of n',
    'gcd': 'gcd(a, b) - Finds greatest common divisor',
    'length': 'length(s) - Returns length of string s',
    'toUpperCase': 'toUpperCase(s) - Converts string to uppercase',
    'toLowerCase': 'toLowerCase(s) - Converts string to lowercase',
    'reverseString': 'reverseString(s) - Reverses string s',
    'concat': 'concat(s1, s2) - Concatenates two strings',
    'charAt': 'charAt(s, position) - Gets character at position',
    'substring': 'substring(s, start, len) - Gets substring',
    'replace': 'replace(s, oldChar, newChar) - Replaces characters',
    'startsWith': 'startsWith(s, prefix) - Checks if string starts with prefix',
    'endsWith': 'endsWith(s, suffix) - Checks if string ends with suffix',
    'arrayLength': 'arrayLength(arr) - Returns array length',
    'getElement': 'getElement(arr, position) - Gets element at position',
    'setElement': 'setElement(arr, position, value) - Sets element at position',
    'reverseArray': 'reverseArray(arr) - Reverses array',
    'sumArray': 'sumArray(arr) - Sums array elements',
    'findMax': 'findMax(arr) - Finds maximum value',
    'findMin': 'findMin(arr) - Finds minimum value',
    'sortArray': 'sortArray(arr) - Sorts array',
    'contains': 'contains(arr, value) - Checks if array contains value',
    'indexOf': 'indexOf(arr, value) - Finds index of value',
    'isEven': 'isEven(num) - Checks if number is even',
    'isOdd': 'isOdd(num) - Checks if number is odd',
    'isPrime': 'isPrime(num) - Checks if number is prime',
    'isPalindrome': 'isPalindrome(num) - Checks if number is palindrome',
    'isAnagram': 'isAnagram(str1, str2) - Checks if strings are anagrams',
    'andOperation': 'andOperation(a, b) - Bitwise AND',
    'orOperation': 'orOperation(a, b) - Bitwise OR',
    'notOperation': 'notOperation(a) - Bitwise NOT',
    'xorOperation': 'xorOperation(a, b) - Bitwise XOR',
    'greaterThan': 'greaterThan(a, b) - Checks if a > b',
    'lessThan': 'lessThan(a, b) - Checks if a < b',
    'decimalToBinary': 'decimalToBinary(n) - Converts decimal to binary',
    'fibonacci': 'fibonacci(n) - Calculates nth Fibonacci number',
    'solveQuadratic': 'solveQuadratic(a, b, c) - Solves quadratic equation',
    'calculateDeterminant': 'calculateDeterminant(a, b, c, d) - Calculates 2x2 determinant',
    'ifElseStatement': 'ifElseStatement(num) - Demonstrates if-else',
    'loops': 'loops(n) - Demonstrates different loops',
    'loopStatement': 'loopStatement(n) - Simple loop demonstration'
};

const functionHandlers = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => {
        if (b === 0) throw new Error("Division by zero");
        return a / b;
    },
    modulo: (a, b) => {
        if (b === 0) throw new Error("Modulo by zero");
        return a % b;
    },
    power: (base, exp) => Math.pow(base, exp),
    square: n => n * n,
    cube: n => n * n * n,
    factorial: n => {
        if (n < 0) throw new Error("Negative factorial");
        let result = 1;
        for (let i = 2; i <= n; i++) result *= i;
        return result;
    },
    gcd: (a, b) => {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b) [a, b] = [b, a % b];
        return a;
    },
    length: s => s.length,
    toUpperCase: s => s.toUpperCase(),
    toLowerCase: s => s.toLowerCase(),
    reverseString: s => [...s].reverse().join(''),
    concat: (s1, s2) => s1 + s2,
    charAt: (s, pos) => {
        if (pos < 0 || pos >= s.length) throw new Error("Position out of range");
        return s[pos];
    },
    substring: (s, start, len) => s.substr(start, len),
    replace: (s, oldChar, newChar) => s.replace(new RegExp(oldChar, 'g'), newChar),
    startsWith: (s, prefix) => s.startsWith(prefix),
    endsWith: (s, suffix) => s.endsWith(suffix),
    arrayLength: arr => arr.length,
    getElement: (arr, pos) => {
        if (pos < 0 || pos >= arr.length) throw new Error("Index out of bounds");
        return arr[pos];
    },
    setElement: (arr, pos, val) => {
        if (pos < 0 || pos >= arr.length) throw new Error("Index out of bounds");
        arr[pos] = val;
        return arr;
    },
    reverseArray: arr => [...arr].reverse(),
    sumArray: arr => arr.reduce((a, b) => a + b, 0),
    findMax: arr => Math.max(...arr),
    findMin: arr => Math.min(...arr),
    sortArray: arr => [...arr].sort((a, b) => a - b),
    contains: (arr, val) => arr.includes(val),
    indexOf: (arr, val) => arr.indexOf(val),
    isEven: n => n % 2 === 0,
    isOdd: n => n % 2 !== 0,
    isPrime: n => {
        if (n <= 1) return false;
        for (let i = 2, s = Math.sqrt(n); i <= s; i++)
            if (n % i === 0) return false;
        return true;
    },
    isPalindrome: n => {
        const s = n.toString();
        return s === [...s].reverse().join('');
    },
    isAnagram: (s1, s2) => {
        const normalize = str => str.toLowerCase().replace(/\s/g, '').split('').sort().join('');
        return normalize(s1) === normalize(s2);
    },
    andOperation: (a, b) => a & b,
    orOperation: (a, b) => a | b,
    notOperation: a => ~a,
    xorOperation: (a, b) => a ^ b,
    greaterThan: (a, b) => a > b,
    lessThan: (a, b) => a < b,
    decimalToBinary: n => n.toString(2),
    fibonacci: n => {
        if (n === 0) return 0;
        if (n === 1) return 1;
        let [a, b] = [0, 1];
        for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
        return b;
    },
    solveQuadratic: (a, b, c) => {
        const discriminant = b * b - 4 * a * c;
        if (discriminant < 0) return "No real solutions";
        const sqrtD = Math.sqrt(discriminant);
        return [(-b + sqrtD)/(2*a), (-b - sqrtD)/(2*a)];
    },
    calculateDeterminant: (a, b, c, d) => a * d - b * c,
    ifElseStatement: num => {
        if (num > 0) return "Positive";
        if (num < 0) return "Negative";
        return "Zero";
    },
    loops: n => {
        let output = [];
        for (let i = 0; i < n; i++) output.push(i);
        let j = 0; while (j < n) output.push(j++);
        let k = 0; do output.push(k++); while (k < n);
        return output.join(', ');
    },
    loopStatement: n => {
        return Array.from({length: n}, (_, i) => `Iteration ${i+1}`).join('\n');
    }
};

// DOM elements - wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM fully loaded, initializing...");

    const codeEditor = document.getElementById('code-editor');
    const outputDisplay = document.getElementById('output-display');
    const runButton = document.getElementById('run-button');
    const clearButton = document.getElementById('clear-button');
    const clearOutputButton = document.getElementById('clear-output-button');
    const manualButton = document.getElementById('manual-button');

    let cursorPosition = 0;
    let variables = {};
    let arrays = {};
    let easyTxtContent = '';

    console.log("Elements found:", { codeEditor, outputDisplay, runButton, clearButton, clearOutputButton, manualButton });

    if (!codeEditor || !outputDisplay || !runButton || !clearButton || !clearOutputButton || !manualButton) {
        console.error("One or more required DOM elements are missing. Buttons will not work.");
        return;
    }

    // Attach event listeners
    attachEventListeners();
    initializeEasyTxt();

    function attachEventListeners() {
        console.log("Attaching event listeners...");

        runButton.addEventListener('click', () => {
            console.log("Run button clicked");
            runCode();
        });

        clearButton.addEventListener('click', () => {
            console.log("Clear button clicked");
            codeEditor.value = '';
            codeEditor.focus();
        });

        clearOutputButton.addEventListener('click', () => {
            console.log("Clear Output button clicked");
            outputDisplay.textContent = '';
        });

        manualButton.addEventListener('click', () => {
            console.log("Manual button clicked");
            showManual();
        });

        codeEditor.addEventListener('input', () => {
            cursorPosition = codeEditor.selectionStart;
        });

        codeEditor.addEventListener('click', () => {
            cursorPosition = codeEditor.selectionStart;
        });

        codeEditor.addEventListener('keydown', (event) => {
            if (event.key === 'Tab') {
                event.preventDefault();
                const start = codeEditor.selectionStart;
                const end = codeEditor.selectionEnd;
                codeEditor.value = codeEditor.value.substring(0, start) + '    ' + codeEditor.value.substring(end);
                codeEditor.selectionStart = codeEditor.selectionEnd = start + 4;
                cursorPosition = codeEditor.selectionStart;
            }
        });
    }

    function insertFunction(functionName) {
        if (!codeEditor) return;
        const functionTemplate = functionName + '(';
        const content = codeEditor.value;
        const newContent = content.substring(0, cursorPosition) + functionTemplate + ')' + content.substring(cursorPosition);
        codeEditor.value = newContent;
        const newCursorPosition = cursorPosition + functionTemplate.length;
        codeEditor.selectionStart = codeEditor.selectionEnd = newCursorPosition;
        cursorPosition = newCursorPosition;
        codeEditor.focus();
    }

    function parseReferenceFunctions() {
        const referenceFunctions = {};
        const lines = easyTxtContent.split('\n');
        let currentFunc = null;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line || line.startsWith('//')) continue;

            const funcMatch = line.match(/^(\w+)\((.*?)\)\s*\{/);
            if (funcMatch) {
                const [_, name, params] = funcMatch;
                currentFunc = name;
                referenceFunctions[name] = {
                    params: params.split(',').map(p => p.trim()).filter(p => p),
                    body: [],
                    lineStart: i + 1
                };
                continue;
            }

            if (line === '}') {
                currentFunc = null;
                continue;
            }

            if (currentFunc && referenceFunctions[currentFunc]) {
                referenceFunctions[currentFunc].body.push(line);
            }
        }
        return referenceFunctions;
    }

    function runCode() {
        if (!codeEditor || !outputDisplay) return;

        const code = codeEditor.value;
        let executionOutput = '';
        const errors = [];
        variables = {};
        arrays = {};
        const functionDeclarations = {};
        const referenceFunctions = parseReferenceFunctions();
        const variableDeclarations = {}; // New: Store declared variables

        try {
            const lines = code.split('\n');
            let mode = null;
            let currentFunction = null;
            let inFunctionBody = false;

            // First Pass: Validate function definitions
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i].trim();
                if (!line || line.startsWith('//')) continue;

                if (line === "#function_definition") {
                    mode = "definition";
                    continue;
                }
                if (line === "#function_implementation") {
                    mode = "implementation";
                    continue;
                }

                if (mode === "definition") {
                    const funcMatch = line.match(/^(\w+)\((.*?)\)\s*\{/);
                    if (funcMatch) {
                        const [_, name, params] = funcMatch;
                        currentFunction = name;
                        inFunctionBody = true;

                        if (!referenceFunctions[name]) {
                            errors.push(`Line ${i + 1}: Error - Function '${name}' is not defined in the reference manual`);
                            continue;
                        }

                        const givenParams = params.split(',').map(p => p.trim()).filter(p => p);
                        const refParams = referenceFunctions[name].params;
                        if (givenParams.length !== refParams.length) {
                            errors.push(`Line ${i + 1}: Error - Function '${name}' expects ${refParams.length} parameters (${refParams.join(', ')}), but found ${givenParams.length}`);
                        } else if (givenParams.join(',') !== refParams.join(',')) {
                            errors.push(`Line ${i + 1}: Error - Parameter names for '${name}' do not match reference (${refParams.join(', ')})`);
                        }

                        functionDeclarations[name] = {
                            params: givenParams,
                            body: [],
                            lineStart: i + 1
                        };
                        continue;
                    }

                    if (line === "}") {
                        inFunctionBody = false;
                        if (currentFunction) {
                            const refBody = referenceFunctions[currentFunction].body.map(l => l.trim());
                            const userBody = functionDeclarations[currentFunction].body.map(l => l.trim());

                            if (refBody.length !== userBody.length) {
                                errors.push(`Line ${functionDeclarations[currentFunction].lineStart}: Error - Function '${currentFunction}' body length does not match reference`);
                            } else {
                                for (let j = 0; j < refBody.length; j++) {
                                    if (refBody[j] !== userBody[j]) {
                                        errors.push(`Line ${functionDeclarations[currentFunction].lineStart + j + 1}: Error - Function '${currentFunction}' body mismatch: expected "${refBody[j]}", got "${userBody[j]}"`);
                                    }
                                }
                            }
                        }
                        currentFunction = null;
                        continue;
                    }

                    if (inFunctionBody && currentFunction) {
                        functionDeclarations[currentFunction].body.push(line);
                    }
                }
            }

            // Second Pass: Parse variable declarations in implementation
            mode = null;
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i].trim();
                if (!line || line.startsWith('//')) continue;

                if (line === "#function_implementation") {
                    mode = "implementation";
                    continue;
                }

                if (mode === "implementation") {
                    // Match array declaration: varName = {value1, value2, ...}
                    const arrayMatch = line.match(/^(\w+)\s*=\s*\{([^}]+)\}$/);
                    if (arrayMatch) {
                        const [_, varName, values] = arrayMatch;
                        const valueArray = values.split(',').map(v => Number(v.trim()));
                        variableDeclarations[varName] = valueArray;
                        continue;
                    }
                    // Match string declaration: varName = "string"
                    const stringMatch = line.match(/^(\w+)\s*=\s*"([^"]+)"$/);
                    if (stringMatch) {
                        const [_, varName, value] = stringMatch;
                        variableDeclarations[varName] = value;
                        continue;
                    }
                }
            }

            // Execution Pass
            mode = null;
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i].trim();
                if (!line || line.startsWith('//')) continue;

                if (line === "#function_implementation") {
                    mode = "implementation";
                    continue;
                }

                if (mode === "implementation") {
                    const funcCall = line.match(/^(\w+)\((.*?)\)$/);
                    if (funcCall) {
                        const [_, fnName, argsStr] = funcCall;
                        // Parse arguments using declared variables
                        const args = argsStr.split(',').map(arg => {
                            const varName = arg.trim();
                            return variableDeclarations[varName] || (!isNaN(varName) ? Number(varName) : varName.replace(/['"]/g, ''));
                        });

                        if (!functionDeclarations[fnName] && !referenceFunctions[fnName]) {
                            errors.push(`Line ${i + 1}: Error - Function '${fnName}' is not defined`);
                            continue;
                        }

                        const expectedParams = functionDeclarations[fnName]?.params || referenceFunctions[fnName]?.params || [];
                        if (args.length !== expectedParams.length) {
                            errors.push(`Line ${i + 1}: Error - Function '${fnName}' expects ${expectedParams.length} arguments, but got ${args.length}`);
                            continue;
                        }

                        if (fnName === 'factorial') {
                            const n = args[0];
                            if (n < 0) {
                                executionOutput += "Error: Factorial is not defined for negative numbers\n";
                            } else {
                                let result = 1;
                                for (let i = 2; i <= n; i++) {
                                    result *= i;
                                }
                                executionOutput += `${result}\n`;
                            }
                        } else if (functionHandlers[fnName]) {
                            try {
                                const result = functionHandlers[fnName](...args);
                                executionOutput += `${result}\n`;
                            } catch (e) {
                                errors.push(`Line ${i + 1}: Runtime Error - ${e.message}`);
                            }
                        }
                    }
                }
            }

            if (errors.length > 0) {
                executionOutput = errors.join('\n');
            } else if (!executionOutput) {
                executionOutput = "Code executed successfully, but no output was generated.";
            }
        } catch (error) {
            executionOutput = `Runtime Error: ${error.message}`;
        }

        outputDisplay.textContent = executionOutput;
        outputDisplay.classList.add('updated');
        setTimeout(() => outputDisplay.classList.remove('updated'), 300);
    }

    function processLine(line) {
        if (line.includes(' if ') && line.includes(' then ')) {
            return handleIfStatement(line);
        }
        if (line.includes(' while ') && line.includes(' do ')) {
            return handleWhileLoop(line);
        }
        if (line.startsWith('output:')) {
            return handleOutputStatement(line);
        }
        return evalFunction(line);
    }

    function extractParams(line, funcName) {
        const regex = new RegExp(`${funcName}\\((.*?)\\)`, 's');
        const match = line.match(regex);
        if (match && match[1]) {
            return match[1].split(',').map(param => param.trim());
        }
        return [];
    }

    function evaluateValue(val) {
        if (variables.hasOwnProperty(val)) {
            return variables[val];
        }
        if (val.includes('(') && val.includes(')')) {
            return evalFunction(val);
        }
        if (val.includes('[') && val.includes(']')) {
            const arrMatch = val.match(/(\w+)\[(\d+)\]/);
            if (arrMatch) {
                const arrName = arrMatch[1];
                const index = parseInt(arrMatch[2]);
                if (arrays.hasOwnProperty(arrName) && index >= 0 && index < arrays[arrName].length) {
                    return arrays[arrName][index];
                }
                throw new Error(`Invalid array access: ${val}`);
            }
        }
        const numVal = parseFloat(val);
        if (!isNaN(numVal)) {
            return numVal;
        }
        if (val.startsWith('"') && val.endsWith('"')) {
            return val.slice(1, -1);
        }
        return val;
    }

    function evaluateArrayRef(val) {
        if (arrays.hasOwnProperty(val)) {
            return arrays[val];
        }
        return null;
    }

    function handleAdd(line) {
        const params = extractParams(line, 'add');
        if (params.length === 2) {
            const a = evaluateValue(params[0]);
            const b = evaluateValue(params[1]);
            return a + b;
        }
        throw new Error("Invalid add syntax");
    }

    function handleSubtract(line) {
        const params = extractParams(line, 'subtract');
        if (params.length === 2) {
            const a = evaluateValue(params[0]);
            const b = evaluateValue(params[1]);
            return a - b;
        }
        throw new Error("Invalid subtract syntax");
    }

    function handleMultiply(line) {
        const params = extractParams(line, 'multiply');
        if (params.length === 2) {
            const a = evaluateValue(params[0]);
            const b = evaluateValue(params[1]);
            return a * b;
        }
        throw new Error("Invalid multiply syntax");
    }

    function handleDivide(line) {
        const params = extractParams(line, 'divide');
        if (params.length === 2) {
            const a = evaluateValue(params[0]);
            const b = evaluateValue(params[1]);
            if (b === 0) throw new Error("Cannot divide by zero");
            return a / b;
        }
        throw new Error("Invalid divide syntax");
    }

    function handleModulo(line) {
        const params = extractParams(line, 'modulo');
        if (params.length === 2) {
            const a = evaluateValue(params[0]);
            const b = evaluateValue(params[1]);
            if (b === 0) throw new Error("Cannot find modulo with zero");
            return a % b;
        }
        throw new Error("Invalid modulo syntax");
    }

    function handlePower(line) {
        const params = extractParams(line, 'power');
        if (params.length === 2) {
            const base = evaluateValue(params[0]);
            const exponent = evaluateValue(params[1]);
            return Math.pow(base, exponent);
        }
        throw new Error("Invalid power syntax");
    }

    function handleSquare(line) {
        const params = extractParams(line, 'square');
        if (params.length === 1) {
            const num = evaluateValue(params[0]);
            return num * num;
        }
        throw new Error("Invalid square syntax");
    }

    function handleCube(line) {
        const params = extractParams(line, 'cube');
        if (params.length === 1) {
            const num = evaluateValue(params[0]);
            return num * num * num;
        }
        throw new Error("Invalid cube syntax");
    }

    function handleFactorial(line) {
        const params = extractParams(line, 'factorial');
        if (params.length === 1) {
            const n = parseInt(evaluateValue(params[0]));
            if (n < 0) throw new Error("Factorial is not defined for negative numbers");
            let result = 1;
            for (let i = 2; i <= n; i++) result *= i;
            return result;
        }
        throw new Error("Invalid factorial syntax");
    }

    function handleGCD(line) {
        const params = extractParams(line, 'gcd');
        if (params.length === 2) {
            let a = parseInt(evaluateValue(params[0]));
            let b = parseInt(evaluateValue(params[1]));
            while (b !== 0) {
                const temp = b;
                b = a % b;
                a = temp;
            }
            return a;
        }
        throw new Error("Invalid gcd syntax");
    }

    function handleLength(line) {
        const params = extractParams(line, 'length');
        if (params.length === 1) {
            const str = evaluateValue(params[0]);
            return str.length;
        }
        throw new Error("Invalid length syntax");
    }

    function handleToUpperCase(line) {
        const params = extractParams(line, 'toUpperCase');
        if (params.length === 1) {
            const str = evaluateValue(params[0]);
            return str.toUpperCase();
        }
        throw new Error("Invalid toUpperCase syntax");
    }

    function handleToLowerCase(line) {
        const params = extractParams(line, 'toLowerCase');
        if (params.length === 1) {
            const str = evaluateValue(params[0]);
            return str.toLowerCase();
        }
        throw new Error("Invalid toLowerCase syntax");
    }

    function handleReverseString(line) {
        const params = extractParams(line, 'reverseString');
        if (params.length === 1) {
            const str = evaluateValue(params[0]);
            return str.split('').reverse().join('');
        }
        throw new Error("Invalid reverseString syntax");
    }

    function handleConcat(line) {
        const params = extractParams(line, 'concat');
        if (params.length === 2) {
            const str1 = evaluateValue(params[0]);
            const str2 = evaluateValue(params[1]);
            return str1 + str2;
        }
        throw new Error("Invalid concat syntax");
    }

    function handleCharAt(line) {
        const params = extractParams(line, 'charAt');
        if (params.length === 2) {
            const str = evaluateValue(params[0]);
            const pos = parseInt(evaluateValue(params[1]));
            if (pos < 0 || pos >= str.length) throw new Error("Position out of range");
            return str[pos];
        }
        throw new Error("Invalid charAt syntax");
    }

    function handleSubstring(line) {
        const params = extractParams(line, 'substring');
        if (params.length === 3) {
            const str = evaluateValue(params[0]);
            const start = parseInt(evaluateValue(params[1]));
            const len = parseInt(evaluateValue(params[2]));
            return str.substr(start, len);
        }
        throw new Error("Invalid substring syntax");
    }

    function handleReplace(line) {
        const params = extractParams(line, 'replace');
        if (params.length === 3) {
            const str = evaluateValue(params[0]);
            const oldChar = evaluateValue(params[1]);
            const newChar = evaluateValue(params[2]);
            return str.replace(new RegExp(oldChar, 'g'), newChar);
        }
        throw new Error("Invalid replace syntax");
    }

    function handleStartsWith(line) {
        const params = extractParams(line, 'startsWith');
        if (params.length === 2) {
            const str = evaluateValue(params[0]);
            const prefix = evaluateValue(params[1]);
            return str.startsWith(prefix);
        }
        throw new Error("Invalid startsWith syntax");
    }

    function handleEndsWith(line) {
        const params = extractParams(line, 'endsWith');
        if (params.length === 2) {
            const str = evaluateValue(params[0]);
            const suffix = evaluateValue(params[1]);
            return str.endsWith(suffix);
        }
        throw new Error("Invalid endsWith syntax");
    }

    function handleArrayLength(line) {
        const params = extractParams(line, 'arrayLength');
        if (params.length === 1) {
            const arr = evaluateArrayRef(params[0]);
            if (!arr) throw new Error("Array not found");
            return arr.length;
        }
        throw new Error("Invalid arrayLength syntax");
    }

    function handleGetElement(line) {
        const params = extractParams(line, 'getElement');
        if (params.length === 2) {
            const arr = evaluateArrayRef(params[0]);
            const pos = parseInt(evaluateValue(params[1]));
            if (!arr) throw new Error("Array not found");
            if (pos < 0 || pos >= arr.length) throw new Error("Position out of range");
            return arr[pos];
        }
        throw new Error("Invalid getElement syntax");
    }

    function handleSetElement(line) {
        const params = extractParams(line, 'setElement');
        if (params.length === 3) {
            const arrName = params[0].trim();
            const pos = parseInt(evaluateValue(params[1]));
            const value = evaluateValue(params[2]);
            if (!arrays[arrName]) throw new Error("Array not found");
            if (pos < 0 || pos >= arrays[arrName].length) throw new Error("Position out of range");
            arrays[arrName][pos] = value;
            return arrays[arrName];
        }
        throw new Error("Invalid setElement syntax");
    }

    function handleReverseArray(line) {
        const params = extractParams(line, 'reverseArray');
        if (params.length === 1) {
            const arr = evaluateArrayRef(params[0]);
            if (!arr) throw new Error("Array not found");
            return [...arr].reverse();
        }
        throw new Error("Invalid reverseArray syntax");
    }

    function handleSumArray(line) {
        const params = extractParams(line, 'sumArray');
        if (params.length === 1) {
            const arr = evaluateArrayRef(params[0]);
            if (!arr) throw new Error("Array not found");
            return arr.reduce((sum, val) => sum + val, 0);
        }
        throw new Error("Invalid sumArray syntax");
    }

    function handleFindMax(line) {
        const params = extractParams(line, 'findMax');
        if (params.length === 1) {
            const arr = evaluateArrayRef(params[0]);
            if (!arr) throw new Error("Array not found");
            return Math.max(...arr);
        }
        throw new Error("Invalid findMax syntax");
    }

    function handleFindMin(line) {
        const params = extractParams(line, 'findMin');
        if (params.length === 1) {
            const arr = evaluateArrayRef(params[0]);
            if (!arr) throw new Error("Array not found");
            return Math.min(...arr);
        }
        throw new Error("Invalid findMin syntax");
    }

    function handleSortArray(line) {
        const params = extractParams(line, 'sortArray');
        if (params.length === 1) {
            const arr = evaluateArrayRef(params[0]);
            if (!arr) throw new Error("Array not found");
            return [...arr].sort((a, b) => a - b);
        }
        throw new Error("Invalid sortArray syntax");
    }

    function handleContains(line) {
        const params = extractParams(line, 'contains');
        if (params.length === 2) {
            const arr = evaluateArrayRef(params[0]);
            const value = evaluateValue(params[1]);
            if (!arr) throw new Error("Array not found");
            return arr.includes(value);
        }
        throw new Error("Invalid contains syntax");
    }

    function handleIndexOf(line) {
        const params = extractParams(line, 'indexOf');
        if (params.length === 2) {
            const arr = evaluateArrayRef(params[0]);
            const value = evaluateValue(params[1]);
            if (!arr) throw new Error("Array not found");
            return arr.indexOf(value);
        }
        throw new Error("Invalid indexOf syntax");
    }

    function handleIsEven(line) {
        const params = extractParams(line, 'isEven');
        if (params.length === 1) {
            const num = evaluateValue(params[0]);
            return num % 2 === 0;
        }
        throw new Error("Invalid isEven syntax");
    }

    function handleIsOdd(line) {
        const params = extractParams(line, 'isOdd');
        if (params.length === 1) {
            const num = evaluateValue(params[0]);
            return num % 2 !== 0;
        }
        throw new Error("Invalid isOdd syntax");
    }

    function handleIsPrime(line) {
        const params = extractParams(line, 'isPrime');
        if (params.length === 1) {
            const num = parseInt(evaluateValue(params[0]));
            if (num < 2) return false;
            for (let i = 2, s = Math.sqrt(num); i <= s; i++) {
                if (num % i === 0) return false;
            }
            return true;
        }
        throw new Error("Invalid isPrime syntax");
    }

    function handleIsPalindrome(line) {
        const params = extractParams(line, 'isPalindrome');
        if (params.length === 1) {
            const num = evaluateValue(params[0]).toString();
            return num === num.split('').reverse().join('');
        }
        throw new Error("Invalid isPalindrome syntax");
    }

    function handleIsAnagram(line) {
        const params = extractParams(line, 'isAnagram');
        if (params.length === 2) {
            const str1 = evaluateValue(params[0]).toLowerCase().split('').sort().join('');
            const str2 = evaluateValue(params[1]).toLowerCase().split('').sort().join('');
            return str1 === str2;
        }
        throw new Error("Invalid isAnagram syntax");
    }

    function handleAndOperation(line) {
        const params = extractParams(line, 'andOperation');
        if (params.length === 2) {
            const a = parseInt(evaluateValue(params[0]));
            const b = parseInt(evaluateValue(params[1]));
            return a & b;
        }
        throw new Error("Invalid andOperation syntax");
    }

    function handleOrOperation(line) {
        const params = extractParams(line, 'orOperation');
        if (params.length === 2) {
            const a = parseInt(evaluateValue(params[0]));
            const b = parseInt(evaluateValue(params[1]));
            return a | b;
        }
        throw new Error("Invalid orOperation syntax");
    }

    function handleNotOperation(line) {
        const params = extractParams(line, 'notOperation');
        if (params.length === 1) {
            const a = parseInt(evaluateValue(params[0]));
            return ~a;
        }
        throw new Error("Invalid notOperation syntax");
    }

    function handleXorOperation(line) {
        const params = extractParams(line, 'xorOperation');
        if (params.length === 2) {
            const a = parseInt(evaluateValue(params[0]));
            const b = parseInt(evaluateValue(params[1]));
            return a ^ b;
        }
        throw new Error("Invalid xorOperation syntax");
    }

    function handleGreaterThan(line) {
        const params = extractParams(line, 'greaterThan');
        if (params.length === 2) {
            const a = evaluateValue(params[0]);
            const b = evaluateValue(params[1]);
            return a > b;
        }
        throw new Error("Invalid greaterThan syntax");
    }

    function handleLessThan(line) {
        const params = extractParams(line, 'lessThan');
        if (params.length === 2) {
            const a = evaluateValue(params[0]);
            const b = evaluateValue(params[1]);
            return a < b;
        }
        throw new Error("Invalid lessThan syntax");
    }

    function handleDecimalToBinary(line) {
        const params = extractParams(line, 'decimalToBinary');
        if (params.length === 1) {
            const num = parseInt(evaluateValue(params[0]));
            return num.toString(2);
        }
        throw new Error("Invalid decimalToBinary syntax");
    }

    function handleFibonacci(line) {
        const params = extractParams(line, 'fibonacci');
        if (params.length === 1) {
            const n = parseInt(evaluateValue(params[0]));
            if (n === 0) return 0;
            if (n === 1) return 1;
            let a = 0, b = 1;
            for (let i = 2; i <= n; i++) {
                const temp = a + b;
                a = b;
                b = temp;
            }
            return b;
        }
        throw new Error("Invalid fibonacci syntax");
    }

    function handleSolveQuadratic(line) {
        const params = extractParams(line, 'solveQuadratic');
        if (params.length === 3) {
            const a = evaluateValue(params[0]);
            const b = evaluateValue(params[1]);
            const c = evaluateValue(params[2]);
            const discriminant = b * b - 4 * a * c;
            if (discriminant < 0) return "No Real Solutions";
            const sqrtD = Math.sqrt(discriminant);
            const root1 = (-b + sqrtD) / (2 * a);
            const root2 = (-b - sqrtD) / (2 * a);
            return [root1, root2];
        }
        throw new Error("Invalid solveQuadratic syntax");
    }

    function handleCalculateDeterminant(line) {
        const params = extractParams(line, 'calculateDeterminant');
        if (params.length === 4) {
            const a = evaluateValue(params[0]);
            const b = evaluateValue(params[1]);
            const c = evaluateValue(params[2]);
            const d = evaluateValue(params[3]);
            return (a * d) - (b * c);
        }
        throw new Error("Invalid calculateDeterminant syntax");
    }

    function handleIfElseStatement(line) {
        const params = extractParams(line, 'ifElseStatement');
        if (params.length === 1) {
            const num = evaluateValue(params[0]);
            if (num > 0) return "Positive";
            else if (num < 0) return "Negative";
            else return "Zero";
        }
        throw new Error("Invalid ifElseStatement syntax");
    }

    function handleLoops(line) {
        const params = extractParams(line, 'loops');
        if (params.length === 1) {
            const n = parseInt(evaluateValue(params[0]));
            let output = [];
            for (let i = 0; i < n; i++) {
                output.push(i);
            }
            let j = 0;
            while (j < n) {
                output.push(j);
                j++;
            }
            let k = 0;
            do {
                output.push(k);
                k++;
            } while (k < n);
            return output.join(', ');
        }
        throw new Error("Invalid loops syntax");
    }

    function handleLoopStatement(line) {
        const params = extractParams(line, 'loopStatement');
        if (params.length === 1) {
            const n = parseInt(evaluateValue(params[0]));
            let output = [];
            for (let i = 1; i <= n; i++) {
                output.push(`Iteration ${i}`);
            }
            return output.join('\n');
        }
        throw new Error("Invalid loopStatement syntax");
    }

    function evalFunction(expression) {
        if (expression.includes('add(')) return handleAdd(expression);
        if (expression.includes('subtract(')) return handleSubtract(expression);
        if (expression.includes('multiply(')) return handleMultiply(expression);
        if (expression.includes('divide(')) return handleDivide(expression);
        if (expression.includes('modulo(')) return handleModulo(expression);
        if (expression.includes('power(')) return handlePower(expression);
        if (expression.includes('square(')) return handleSquare(expression);
        if (expression.includes('cube(')) return handleCube(expression);
        if (expression.includes('factorial(')) return handleFactorial(expression);
        if (expression.includes('gcd(')) return handleGCD(expression);
        if (expression.includes('length(')) return handleLength(expression);
        if (expression.includes('toUpperCase(')) return handleToUpperCase(expression);
        if (expression.includes('toLowerCase(')) return handleToLowerCase(expression);
        if (expression.includes('reverseString(')) return handleReverseString(expression);
        if (expression.includes('concat(')) return handleConcat(expression);
        if (expression.includes('charAt(')) return handleCharAt(expression);
        if (expression.includes('substring(')) return handleSubstring(expression);
        if (expression.includes('replace(')) return handleReplace(expression);
        if (expression.includes('startsWith(')) return handleStartsWith(expression);
        if (expression.includes('endsWith(')) return handleEndsWith(expression);
        if (expression.includes('arrayLength(')) return handleArrayLength(expression);
        if (expression.includes('getElement(')) return handleGetElement(expression);
        if (expression.includes('setElement(')) return handleSetElement(expression);
        if (expression.includes('reverseArray(')) return handleReverseArray(expression);
        if (expression.includes('sumArray(')) return handleSumArray(expression);
        if (expression.includes('findMax(')) return handleFindMax(expression);
        if (expression.includes('findMin(')) return handleFindMin(expression);
        if (expression.includes('sortArray(')) return handleSortArray(expression);
        if (expression.includes('contains(')) return handleContains(expression);
        if (expression.includes('indexOf(')) return handleIndexOf(expression);
        if (expression.includes('isEven(')) return handleIsEven(expression);
        if (expression.includes('isOdd(')) return handleIsOdd(expression);
        if (expression.includes('isPrime(')) return handleIsPrime(expression);
        if (expression.includes('isPalindrome(')) return handleIsPalindrome(expression);
        if (expression.includes('isAnagram(')) return handleIsAnagram(expression);
        if (expression.includes('andOperation(')) return handleAndOperation(expression);
        if (expression.includes('orOperation(')) return handleOrOperation(expression);
        if (expression.includes('notOperation(')) return handleNotOperation(expression);
        if (expression.includes('xorOperation(')) return handleXorOperation(expression);
        if (expression.includes('greaterThan(')) return handleGreaterThan(expression);
        if (expression.includes('lessThan(')) return handleLessThan(expression);
        if (expression.includes('decimalToBinary(')) return handleDecimalToBinary(expression);
        if (expression.includes('fibonacci(')) return handleFibonacci(expression);
        if (expression.includes('solveQuadratic(')) return handleSolveQuadratic(expression);
        if (expression.includes('calculateDeterminant(')) return handleCalculateDeterminant(expression);
        if (expression.includes('ifElseStatement(')) return handleIfElseStatement(expression);
        if (expression.includes('loops(')) return handleLoops(expression);
        if (expression.includes('loopStatement(')) return handleLoopStatement(expression);
        return undefined;
    }

    function handleIfStatement(line) {
        const condition = line.split(' if ')[1].split(' then ')[0];
        const body = line.split(' then ')[1];
        if (evaluateExpression(condition)) {
            return processLine(body);
        }
        return null;
    }

    function handleWhileLoop(line) {
        const condition = line.split(' while ')[1].split(' do ')[0];
        const body = line.split(' do ')[1];
        let result = null;
        while (evaluateExpression(condition)) {
            result = processLine(body);
        }
        return result;
    }

    function handleOutputStatement(line) {
        const value = line.substring('output:'.length).trim();
        return evaluateExpression(value);
    }

    function evaluateExpression(expr) {
        if (expr.includes('+')) {
            const parts = expr.split('+').map(p => evaluateValue(p.trim()));
            return parts.reduce((a, b) => a + b);
        }
        if (expr.includes('-')) {
            const parts = expr.split('-').map(p => evaluateValue(p.trim()));
            return parts.reduce((a, b) => a - b);
        }
        if (expr.includes('*')) {
            const parts = expr.split('*').map(p => evaluateValue(p.trim()));
            return parts.reduce((a, b) => a * b);
        }
        if (expr.includes('/')) {
            const parts = expr.split('/').map(p => evaluateValue(p.trim()));
            return parts.reduce((a, b) => a / b);
        }
        if (expr.includes(' is ')) {
            const parts = expr.split(' is ').map(p => evaluateValue(p.trim()));
            return parts[0] === parts[1];
        }
        if (expr.includes(' is not ')) {
            const parts = expr.split(' is not ').map(p => evaluateValue(p.trim()));
            return parts[0] !== parts[1];
        }
        if (expr.includes(' is greater than ')) {
            const parts = expr.split(' is greater than ').map(p => evaluateValue(p.trim()));
            return parts[0] > parts[1];
        }
        if (expr.includes(' is less than ')) {
            const parts = expr.split(' is less than ').map(p => evaluateValue(p.trim()));
            return parts[0] < parts[1];
        }
        return evaluateValue(expr);
    }

    function initializeEasyTxt() {
        fetch('easy.txt')
            .then(response => response.text())
            .then(data => {
                easyTxtContent = data;
                console.log("easy.txt loaded successfully");
            })
            .catch(error => {
                console.error('Error loading easy.txt:', error);
                easyTxtContent = '';
            });
    }

    function showManual() {
        const manualPanel = document.getElementById('manual-panel');
        const manualContent = document.getElementById('manual-content');

        if (!manualPanel || !manualContent) {
            console.error("Manual panel or content element not found");
            return;
        }

        manualPanel.style.display = 'block';

        fetch('easy.txt')
            .then(response => response.text())
            .then(data => {
                easyTxtContent = data;
                manualContent.innerText = data;
                console.log("Manual content loaded");
            })
            .catch(error => {
                manualContent.innerText = 'Error loading manual: ' + error.message;
                console.error("Manual fetch error:", error);
            });
    }
});