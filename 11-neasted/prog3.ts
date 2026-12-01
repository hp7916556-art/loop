export{}
const mainFunc = function (): void {

    const innerFunc = function (): void {

        const subFunc = function (): void {
            console.log("Hello From subFunc");
        };

        subFunc();
        console.log("Hello From innerFunc");
    };

    innerFunc();
    console.log("Hello From mainFunc");
};

mainFunc();