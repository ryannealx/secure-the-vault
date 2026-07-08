let code1 = 10;
let code2 = 40;
let code3 = 39;
let message = "The vault has been secured. The combination is: ";
let codeA = code1 + "-" + code2 + "-" + code3;
let codeB = ` ${code1}-${code2}-${code3}`;

console.log("7 + 3 = " + code1);
console.log("120/3 - 20 = " + code2);
console.log("100 % 61 = " + code3);
console.log("code1 + code2 + code3 = " + codeA);
console.log(message + codeA + codeB);

// I have to admit I'm unsure if I needed to print every single step as instructions only said to console.log the final step, but I figured I needed to do it this way to "show my work" for when you open the browser.//
