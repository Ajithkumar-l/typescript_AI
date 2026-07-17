// real time example of for loop in automation testing with Array of test cases for classic , for of loop, for in loop, for of loop and for each loop, for in loop
let testCases: string[] = ["testCase1", "testCase2", "testCase3"];

// Classic for loop
for (let i: number = 0; i < testCases.length; i++) {
    console.log("Running:", testCases[i]);
}

// For...of loop
for (let testCase of testCases) {
    console.log("Running:", testCase);
}

// For...in loop
for (let index in testCases) {
    console.log("Running:", testCases[index]);
}

// ForEach loop
testCases.forEach((testCase: string) => {
    console.log("Running:", testCase);
});
