let code1 = 10;
let code2 = 40;
let code3 = 39;
let message = "The vault has been secured. The combination is: ";
let codeA = "10-40-39";
let codeB = ` ${code1}, ${code2}, ${code3}`;

console.log("7 + 3 = " + code1);
console.log("120/3 - 20 = " + code2);
console.log("100 % 61 = " + code3);
console.log("code1 + code2 + code3 = " + codeA);
console.log(message + codeA + codeB);
