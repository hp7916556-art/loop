const outerFunc = () => {
    let n = 0;

    return () => {
        return n += 1;
    };

   
};

const sum = outerFunc();

console.log(sum());
console.log(sum());
console.log(sum());
console.log(sum());

// const outerFunc = () => {
//     let n = 0;

//     return () => {
//         return n += 1;
//     };
// };

// const sum = outerFunc();

// console.log(sum());
// console.log(sum());
// console.log(sum());
// console.log(sum());
// console.log(sum());
// console.log(sum());
// console.log(sum());
// console.log(sum());
// console.log(sum());
