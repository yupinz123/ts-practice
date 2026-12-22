function calculate(a, b, operator) {
    if (operator === "+") {
        return (`${a} + ${b} = ${a + b}`);
    } else if (operator === "-") {
        return (`${a} - ${b} = ${a - b}`);
    } else if (operator === "*") {
        return (`${a} × ${b} = ${a * b}`);
    } else if (operator === "/" && b === 0) {
        return ("ゼロで割ることはできません");
    } else if (operator === "/") {
        return (`${a} ÷ ${b} = ${a / b}`);
    } else {
        return ("無効な演算子");
    }
}

console.log(calculate(7, 2, "+"));
console.log(calculate(7, 2, "*"));
console.log(calculate(7, 2, "-"));
console.log(calculate(7, 2, "/"));
console.log(calculate(7, 0, "/"));
console.log(calculate(7, 0, "a"));