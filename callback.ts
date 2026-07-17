// Example 1: Basic Callback Function
function fetchData(callback: (data: string) => void): void {
    setTimeout(() => {
        const data = "Sample Data";
        callback(data);
    }, 1000);
}

// Calling fetchData with a callback
fetchData((result) => {
    console.log("Received:", result);
});

// Example 2: Callback Function with HIgher-Order Function
function processData(data: string, callback: (processedData: string) => void): void {
    const processedData = data.toUpperCase();
    callback(processedData);
}

// Calling processData with a callback
processData("Hello TypeScript", (result) => {
    console.log("Processed:", result);
});
