let arr=[1,2,3,4,5]

let data=arr.map((val , index)=>
{
    console.log("index",index);
    return val*5;

}
);
console.log(data);

