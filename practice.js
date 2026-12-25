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

// function addPrefix(text, prefix) {
//     const pre = prefix || "default" ;
//     return pre + text;
// }
// console.log(addPrefix("文字列"));
// console.log(addPrefix("文字列", "カスタム"));

// function fn() {
//     console.log("fnが呼び出されました");
// }
// // 関数`fn`を`myFunc`変数に代入している
// const myFunc = fn;
// myFunc();

// factorialは関数の外から呼び出せる名前
// innerFactは関数の外から呼び出せない名前
// const factorial = function innerFact(n) {
//     if (n === 0) {
//         return 1;
//     }
//     // innerFactを再帰的に呼び出している
//     return n * innerFact(n - 1);
// };
// console.log(factorial(3)); // => 6

//無名関数
// const a = function (x,y) {
//     return [x, y];
// }
// console.log(a(1, 2));
// console.log(a(1));

//Arrow Function
// const a = (x, y) => [x, y];
// console.log(a(1, 2));
// console.log(a(1));

// const a = [1,2,3];
// a.forEach(cv => {
//     console.log(cv);
// });

// const c = [1,2,3];
// for (const v of c) {
//     console.log(v);
// }

// const game = ["原神","スタレ", "ゼンゼロ"];
// console.log(game[0]);
// console.log(game.length);
// game.push("プチプラネット");
// console.log(game);

// const title = "名前";

const game = {
    "title": "原神",
    "Clear": false,
    "price": 10000
};
console.log(game.title);
console.log(game);
game.Clear = true;
console.log(game);