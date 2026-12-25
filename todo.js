const tasks = [
    { title: "牛乳を買う", done: false },
    { title: "レポートを出す", done: true },
    { title: "部屋を片付ける", done: false }
];

function showTasks(tasks) {
    tasks.forEach((todo, index) => {
        const mark = todo.done ? "[x]" : "[ ]";
        console.log(`${index + 1}. ${mark}${todo.title}`);
    });
}

function addTask(list, task) {
    list.push({title: task, done: false});
}

addTask(tasks, "ゲームやる");
showTasks(tasks);