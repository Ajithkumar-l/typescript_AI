// Callback function realtime example
function fetchDataWithCallback(callback: (data: string) => void): void {
    
    setTimeout(() => {
        const data = "Sample Data";
        callback(data);
    }, 2000);

    console.log("Waiting for result")
}

// Callback hell
fetchDataWithCallback((result) => {
    console.log("Received1:", result);
    fetchDataWithCallback((result) => {
        console.log("Received2:", result);
        fetchDataWithCallback((result) => {
            console.log("Received:", result);
        });
    });
});