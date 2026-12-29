const tasks = [
    { title: "牛乳を買う", done: false },
    { title: "レポートを出す", done: true },
    { title: "部屋を片付ける", done: false }
];

function showRemaining(list) {
    const remaining = list.filter((task) => !task.done); // A

    if (remaining.length === 0) { // B
        console.log("全部終わりました");
        return; // C
    }

    console.log(`残り${remaining.length}件`);
    for (const task of remaining) { // D
        console.log(`- ${task.title}`);
    }
}

showRemaining(tasks);

//予想
// 残り2件
// - 牛乳を買う
// - 部屋を片付ける

// A remainingに、それぞれのタスクのtrueとfalseを反転して、filterでtrueだけtasksの配列を代入
// B タスクが全部完了ならifの中を実行
// C 関数から、returnで抜ける
// D taskをmemainingからひとつづつ取り出し、conosolelog出す

// 結果
// 予想と同じ
// lengthは、trueの数だけ取り出すから、わざと!で反転してるのか
// 最初はよくわからんくて読み進めたけど、追っていくと、trueしかlengthでは数えられなかった記憶があってその通りだった

console.log(tasks.length);
console.log(tasks.filter((task) => !task.done));