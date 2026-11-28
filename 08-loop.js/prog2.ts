 export{}
 let i=1;
let str1 ="";
let str2 ="";

while(i <=10){
if (i%2 !=0){
    str1 += `${i},`;
}
else{
    str2 += `${i},`;
}

i ++;

}
console .log("odd value 1 to 10:", str1);
console .log("odd value 1 to 10:", str2);