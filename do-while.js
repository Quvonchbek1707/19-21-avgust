
// Task 4

let son = prompt("Son kiriting: ");
let summa = 0;
let index = 0;
do{
    summa+=Number(son[index]);
    index++;
}while(index<son.length);
if(summa%2===0){
    console.log("Juft");
}else{
    console.log("Toq");
}




// Task 5


let pr = Number(prompt("Sonni kiriting: "));
let result = [0, 1];
let fibbo1 = 0;
let fibbo2 = 1;
let fibbo;
do{
    fibbo = fibbo1+fibbo2;
    fibbo1 = fibbo2;
    fibbo2 = fibbo;
    if(fibbo<pr){
        result.push(fibbo);
    }
}while(fibbo<=pr);
console.log(result.join(" "));


// Task 6


let raqam = Number(prompt("Son bering: "));
let count = 0;
do{
    count++;
    raqam = parseInt(raqam/10);
}while(raqam>0);
console.log(count);


