// Real time with function in automation testing with parameters and return type, function with default parameters, function with optional parameters, function with rest parameters, function overloading, function expression, arrow function, anonymous function, IIFE (Immediately Invoked Function Expression), recursive function, callback function, higher-order function, closure, and generator function  

// Example 1: Function with Parameters and Return Type
function addNumbers(a: number, b: number): number {
    return a + b;
}

// Example 2: Function with Default Parameters
function greet(name: string = "Guest"): string {
    return `Hello, ${name}!`;
}

// Example 3: Function with Optional Parameters
function multiplyNumbers(a: number, b?: number): number {
    return b ? a * b : a * 2; // If b is not provided, multiply a by 2
}

// Example 4: Function with Rest Parameters
function sumNumbers(...numbers: number[]): number {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}

// Example 5: Function Overloading
function display(value: string): void;
function display(value: number): void;
function display(value: any): void {
    console.log("Value:", value);
}

// Example 6: Function Expression
const square = function (x: number): number {
    return x * x;
};

// Example 7: Arrow Function

const cube = (x: number): number => x * x * x;

// Example 8: Anonymous Function
setTimeout(function () {
    console.log("This is an anonymous function executed after 2 seconds");
}, 2000);

// Example 9: IIFE (Immediately Invoked Function Expression)
(function () {
    console.log("This is an IIFE executed immediately");
})();

// Example 10: Recursive Function
function factorial(n: number): number {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

// Example 11: Callback Function
function fetchDataWithCallback(callback: (data: string) => void): void {
    setTimeout(() => {
        const data = "Sample Data";
        callback(data);
    }, 1000);
}

// Example 12: Higher-Order Function
function operateOnNumbers(a: number, b: number, operation: (x: number, y: number) => number): number {
    return operation(a, b);
}

// Example 13: Closure
function outerFunction(outerVariable: string) {
    return function innerFunction(innerVariable: string) {
        console.log(`Outer Variable: ${outerVariable}, Inner Variable: ${innerVariable}`);
    };
}
