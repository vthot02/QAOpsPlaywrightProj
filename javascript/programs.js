//Array Functions
//Print all even numbers from 12 to 20

const numb= [12,13,14,15,16,17,18,19,20];
let res=[];
//int[] res; In Java we can declare an array like this but in JS we need to use let or const to declare an array
for(let i=0;i<numb.length;i++){
    if(numb[i]%2==0){
        res.push(numb[i]);
    }
}
console.log(res);

//we can do this by the below way also
const res2 = numb.filter(item => item%2==0);
console.log(res2);



//Sum of all numbers from 1 to 10
const numb2= [1,2,3,4,5,6,7,8,9,10];
const sum = numb2.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sum);

// If we want to multiply all values by 3 and the print the array we can do it by the below way
const res3 = numb.map(item => item * 3);
console.log(res3);

// If we combine these all together we can do it by the below way
const resu= numb.filter(res=>res%2==0).map(res=>res*3).reduce((accumulator,value)=>accumulator+value,0);
console.log(resu);