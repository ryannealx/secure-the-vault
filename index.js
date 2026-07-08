let code1;
code1 = 7 + 3;
let code2;
code2 = 180 / 3 - 20;
let code3 = 100 % 61;
let message = "The vault has been secured. The combination is: ";
let codeA = code1 + "-" + code2 + "-" + code3;
let codeB = ` ${code1}-${code2}-${code3}`;

console.log(message + codeA + codeB);
