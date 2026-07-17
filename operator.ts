// Operator Arithmetic example and conditions with realtime example with variable console results + , - , / , * , % , ++ , -- , == , != , === , !== , > , < , >= , <= , && , || , ! 

// Arithmetic Operators
let a: number = 10;
let b: number = 5;
let c: number = a + b;
let d: number = a - b;
let e: number = a * b;
let f: number = a / b;
let g: number = a % b;
let h: number = a++;
let i: number = --b;

let j: boolean = a == b;
let k: boolean = a != b;
let l: boolean = a === b;
let m: boolean = a !== b;
let n: boolean = a > b;
let o: boolean = a < b;
let p: boolean = a >= b;
let q: boolean = a <= b;
let r: boolean = (a > b && b > 0);
let s: boolean = (a > b || b > 0);
let t: boolean = !(a > b);

console.log("Addition:", c);
console.log("Subtraction:", d);
console.log("Multiplication:", e);      
console.log("Division:", f);
console.log("Modulus:", g);
console.log("Increment:", h);
console.log("Decrement:", i);
console.log("Equal to:", j);
console.log("Not equal to:", k);        
console.log("Strict equal to:", l);
console.log("Strict not equal to:", m);
console.log("Greater than:", n);
console.log("Less than:", o);   
console.log("Greater than or equal to:", p);
console.log("Less than or equal to:", q);
console.log("Logical AND:", r);
console.log("Logical OR:", s);
console.log("Logical NOT:", t);

// Real-time example with variables
let price: number = 100;
let discount: number = 20;
let finalPrice: number = price - discount;

console.log("Final Price:", finalPrice);

// Real-time example with conditions ternary operator
let isMember: boolean = true;
let membershipDiscount: number = isMember ? 10 : 0;
let totalPrice: number = finalPrice - membershipDiscount;

console.log("Total Price after membership discount:", totalPrice);


// Real-time example with === vs == operator    

// let x: number = 5;
// let y: string = "5";    

// let isEqual: boolean = (x == y); // true, because == does type coercion
// let isStrictEqual: boolean = (x === y); // false, because === checks for both value and type

// console.log("Is Equal (==):", isEqual);
// console.log("Is Strict Equal (===):", isStrictEqual);   
