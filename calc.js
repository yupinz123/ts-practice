const a = 7;
const b = 2;
const operator = "*";

if (operator === "+") {
    console.log(`${a} + ${b} = ${a + b}`);
} else if (operator === "-") {
    console.log(`${a} - ${b} = ${a - b}`);
} else if (operator === "*") {
    console.log(`${a} × ${b} = ${a * b}`);
} else if (operator === "/" && b === 0) {
    console.log("ゼロで割ることはできません");
} else if (operator === "/") {
    console.log(`${a} ÷ ${b} = ${a / b}`);
} else {
    console.log("無効な演算子");
}