 export{}
let i = 1;
let str1 = "";
while(i<=50){

    if(i % 3 == 0 && i % 5 == 0){
        str1 += `${i}, `
    }

    i++;
}

console.log("Divisible value of 3 and 5 is: ",str1);

