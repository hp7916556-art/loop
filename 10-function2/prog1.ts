// call back function


function demo(callback: () => void): void {
    callback();
}

function message(): void {
    console.log("Hello");
}

demo(message);