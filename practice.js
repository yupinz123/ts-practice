// const bookTitle = "JavaScript Primer",
//     bookCategory = "プログラミング";
// console.log(bookTitle, bookCategory);

// let bookTitle
// bookTitle = "JavaScript Primer";
// bookTitle = "JavaScript Primer2";
// console.log(bookTitle);

// let x = 1;
// let x = 2;

// var x = 1;
// var x = 2;
// console.log(x);

// let 1st = 1;
// let var

// const object = {
//     key: "value"
// };
// object.key = "new value";
// console.log(object.key);

// const a = 7;
// if (a > 10) {
//     console.log("大きい");
// } else if (a > 5) {
//     console.log("ふつう");
// } else {
//     console.log("小さい");
// }

// function double(num) {
//     return num * 2;
// }
// console.log(double(10));

// function double(x,y) {
//     return [x, y];
// }
// console.log(double(1, 2));
// console.log(double(1));

// function echo(x = "default") {
//     return x;
// }
// console.log(echo(1));
// console.log(echo());

function addPrefix(text, prefix) {
    const pre = prefix || "default" ;
    return pre + text;
}
console.log(addPrefix("文字列"));
console.log(addPrefix("文字列", "カスタム"));