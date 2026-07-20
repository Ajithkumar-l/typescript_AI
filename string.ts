// string letrials with typescript
let greeting: string = "Hello, World!";
console.log(greeting);

// String concatenation
let Username: string = "Alice";
let welcomeMessage: string = greeting + " My name is " + name + ".";
console.log(welcomeMessage);

// Template literals
let age: number = 30;
let templateMessage: string = `Hello, ${name}. You are ${age} years old.`;
console.log(templateMessage);

// String methods
let sampleString: string = "TypeScript is awesome!";
console.log("Length:", sampleString.length);
console.log("Uppercase:", sampleString.toUpperCase());
console.log("Lowercase:", sampleString.toLowerCase());
console.log("Substring:", sampleString.substring(0, 10));

// String includes
let searchString: string = "awesome";
console.log(`Does the string include "${searchString}"?`, sampleString.includes(searchString));

// String replace
let replacedString: string = sampleString.replace("awesome", "fantastic");
console.log("Replaced String:", replacedString);

// String split
let csvString: string = "apple,banana,cherry";
let fruits: string[] = csvString.split(",");
console.log("Fruits Array:", fruits);

// String trim
let stringWithSpaces: string = "   Trim me!   ";
console.log("Before Trim:", `"${stringWithSpaces}"`);
console.log("After Trim:", `"${stringWithSpaces.trim()}"`);

// String startsWith and endsWith
let startsWith: string = "Type";
let endsWith: string = "awesome!";
console.log(`Does the string start with "${startsWith}"?`, sampleString.startsWith(startsWith));
console.log(`Does the string end with "${endsWith}"?`, sampleString.endsWith(endsWith));

// String charAt
let charIndex: number = 5;
console.log(`Character at index ${charIndex}:`, sampleString.charAt(charIndex));
