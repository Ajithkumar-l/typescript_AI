// Example 1: Using push and pop methods
let testCasesList: string[] = ["testCase1", "testCase2", "testCase3"];
console.log("Initial Test Cases:", testCasesList);

testCasesList.push("testCase4");
console.log("After Push:", testCasesList);

testCasesList.pop();
console.log("After Pop:", testCasesList);   

// Example 2: Using shift and unshift methods
testCasesList.unshift("testCase0");
console.log("After Unshift:", testCasesList);

testCasesList.shift();
console.log("After Shift:", testCasesList); 

// Example 3: Using includes method
let isTestCasePresent: boolean = testCasesList.includes("testCase2");
console.log("Is testCase2 present?", isTestCasePresent);

// Example 4: Using indexOf method
let testCaseIndex: number = testCasesList.indexOf("testCase2");
console.log("Index of testCase2:", testCaseIndex); 

// Example 5: Using map method
let upperCaseTestCases: string[] = testCasesList.map((testCase: string) => testCase.toUpperCase());
console.log("Upper Case Test Cases:", upperCaseTestCases);

// Example 6: Using filter method
let filteredTestCases: string[] = testCasesList.filter((testCase: string) => testCase.includes("1"));
console.log("Filtered Test Cases (containing '1'):", filteredTestCases);

// Example 7: Using find method
let foundTestCase: string | undefined = testCasesList.find((testCase: string) => testCase === "testCase2");
console.log("Found Test Case:", foundTestCase);

// Example 8: Using for-each method
testCasesList.forEach((testCase: string) => {
    console.log("Running Test Case:", testCase);
});