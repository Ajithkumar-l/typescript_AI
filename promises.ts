// promise example
function fetchDataWithPromise(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Sample Data");
        }, 2000);
    });
}

// Usage
fetchDataWithPromise().then((result) => {
    console.log("Received:", result);
});


// promise example with pending, resolved and rejected states
function fetchDataWithPromiseStates(shouldResolve: boolean): Promise<string> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldResolve) {
                resolve("Sample Data");
            } else {
                reject("Error: Data not found");
            }
        }, 2000);
    });
}

// Usage
fetchDataWithPromiseStates(true)
    .then((result) => {
        console.log("Received:", result);
    })
    .catch((error) => {
        console.error(error);
    });

// promise example with async/await
async function fetchDataWithAsyncAwait() {
    try {
        const result = await fetchDataWithPromiseStates(true);
        console.log("Received:", result);
    } catch (error) {
        console.error(error);
    }
}

// Usage
fetchDataWithAsyncAwait();  
