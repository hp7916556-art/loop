const mainFunc = function (): void {
    console.log("Hello From mainFunc");

    const innerFunc = function (): void {
        console.log("Hello From innerFunc");

        const subFunc = function (): void {
            console.log("Hello From subFunc");
        };

        subFunc();
    };

    innerFunc();
};

mainFunc();