// Task 1

let str = prompt("Son kiriting: ");
let son = str.length-1;
let max = -1;

while(son>=0){
    if(Number(str[son])>max){
        max = Number(str[son]);
    }
    son--;
}
console.log(max);


// Task 2

let ftr = Number(prompt("Son kiriting: "));
let ikki = "";
while(str>0){
    ikki = ftr%2 + ikki
    ftr = parseInt(ftr/2);
}
console.log(ikki);


// Task 3

let dtr = Number(prompt("Sonni kiriting: "));
let tubSon = [];
while(dtr>1){
    let son = dtr;
    let flag = true;
    let i = 2;
    while(i*i<=son){
        if(son%i===0){
            flag = false;
            break;
        }
        i++;
    }
    if(flag){
        tubSon.push(son);
    }
    dtr--;
}
tubSon=tubSon.reverse();
tubSon=tubSon.join(" ");
console.log(tubSon);