// This program demonstrates the use of different data types in TypeScript

// Number
let age: number = 25;
console.log("Age:", age);

// String
let UserName: string = "John Doe";
console.log("Name:", UserName);

// Boolean
let isStudent: boolean = true;
console.log("Is Student:", isStudent);

// Array
let scores: number[] = [90, 85, 88];
console.log("Scores:", scores);

// Tuple
let person: [string, number] = ["Alice", 30];
console.log("Person:", person);

// Enum
enum Color {
    Red,
    Green,
    Blue
}
let favoriteColor: Color = Color.Green;
console.log("Favorite Color:", favoriteColor);

// Any
let randomValue: any = 42;
console.log("Random Value:", randomValue);
randomValue = "Now I'm a string";
console.log("Random Value:", randomValue);

// Void
function logMessage(message: string): void {
    console.log("Log:", message);
}   

// Null and Undefined
let nullValue: null = null;
let undefinedValue: undefined = undefined;
console.log("Null Value:", nullValue);
console.log("Undefined Value:", undefinedValue);