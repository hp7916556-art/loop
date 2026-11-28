export{}
let i = 1;
let n = 13;
let count = 0;
let str1 = "";

while(i <= n){
    if(n % i == 0){
        count++;
    }
    i++;
}

if(count == 2){
    console.log(`${n} is prime number.`);
    
}else{
    console.log(`${n} is not a prime number.`);
    
}