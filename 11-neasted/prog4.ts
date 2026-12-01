export {};

let n = 10;

const outerFunc = function (): void {

    let n = 30;

    const innerFunc = function (): void {

        let n = 20;
        console.log("Hello From innerFunc:", n);
    };

    innerFunc();

    console.log("Hello From outerFunc:", n);
};

outerFunc();

console.log("Global:", n);