// // Task 1

// const kopaytma  = (n) => {
//     let kop = 1;
//     while(n>0){
//         kop*=n%10
//         n/=10
//         n=Math.floor(n)
//     }
//     return kop
// }
// console.log(kopaytma(234))

// // Task 2

// const perfect = (n) => {
//     let son = 0;
//     for(let i = 1; i<n; i++){
//         if(n%i===0){
//             son+=i;
//         }
//     }
//     if(son==n){
//         return true
//     }else{
//         return false
//     }
// }
// console.log(perfect(28))

// // Task 3

// const uzun = (str) => {
//     let str1 = str.split(" ");
//     let long = str1[0];
//     for(let i = 0; i< str1.length; i++){
//         if(str1[i].length>long.length){
//             long = str1[i]
//         }
//     }
//     return long
// }
// console.log(uzun("Men JavaScriptni organayapman"))