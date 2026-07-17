// Control Flow Statements with real world examples in Automation testing

// Example 1: If-Else Statement and else if
let testResult = "pass";
if (testResult === "pass") {
    console.log("Test Passed");
} else if (testResult === "fail") {
    console.log("Test Failed");
} else {
    console.log("Unknown Result");
}

// Example 2: Switch Statement
let browser = "chrome";
switch (browser) {
    case "chrome":
        console.log("Testing on Chrome");
        break;
    case "firefox":
        console.log("Testing on Firefox");
        break;
    default:
        console.log("Unknown Browser");
}

// Example 3: Ternary Operator
let age = 18;
let isAdult = (age >= 18) ? "Adult" : "Minor";
console.log("Age Group:", isAdult);
