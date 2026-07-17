// Example 1: Function with Flexible Parameters input   
function logMessages(...messages: string[]): void {
    messages.forEach((msg: string) => console.log(msg));
}

// Calling logMessages with multiple string arguments
logMessages("Test started", "Running test case 1", "Test passed");
logMessages("Login successful", "Dashboard loaded");

// Example 2: Function with Object Parameter
function printUserInfo(user: { name: string; age: number }): void {
    console.log(`Name: ${user.name}, Age: ${user.age}`);
}

// Calling printUserInfo with object argument
printUserInfo({ name: "John Doe", age: 30 });
printUserInfo({ name: "Jane Smith", age: 25 });

// Example 3: Function with Union Type Parameter
function displayValue(value: string | number): void {
    console.log("Value:", value);
}

// Calling displayValue with string and number arguments
displayValue("Hello TypeScript");
displayValue(42);
displayValue("Test Result");
displayValue(100);


// optional parameter
function greetUser(name: string, age?: number): void {
    if (age) {
        console.log(`Hello ${name}, you are ${age} years old.`);
    } else {
        console.log(`Hello ${name}, age not specified.`);
    }
}

// Calling greetUser with and without age
greetUser("Alice", 30);
greetUser("Bob");

// default parameter
function greetWithDefault(name: string = "Guest"): void {
    console.log(`Hello ${name}`);
}   

// rest parameter with flexible number of arguments with different types
function logMixedMessages(...messages: (string | number)[]): void {
    messages.forEach((msg) => console.log(msg));
}

// Calling logMixedMessages with different types of arguments
logMixedMessages("Test started", 1, "Test passed", 2);