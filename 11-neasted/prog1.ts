const ram = function (): void {
    console.log("Hello From Ram");

    const krishna = function (): void {
        console.log("Hello From Krishna");

        const veer = function (): void {
            console.log("Hello From Veer");
        };

        veer();
    };

    krishna();
};

ram();