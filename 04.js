let number=[1,2,3,4,"five",true];
number.splice(2,0,9);
console.log(number);


//array are mutable
//push()
//pop()
//unshift()
//shift()
//slice(start,end)
//splice()
console.log(number.length);
console.log(number.indexOf("five"));
console.log(number.lastIndexOf("five"));
console.log(number.join(","));


let num1=[1,2,3,];
let num2=[,5,6,7];
console.log(num1+num2);


let numbers=[1,2,3,4,"five",true];
for(let num in numbers){
    console.log(num);//index return//of/


    //foreach,map,filter,reduce,find,findindex, arrays spreading, arrays distructor.
    //regular expression
}