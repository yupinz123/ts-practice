type Task = {title: string; done: boolean}

const tasks: Task[] = [
    { title: "牛乳を買う", done: false },
    { title: "レポートを出す", done: true },
    { title: "部屋を片付ける", done: false }
];

function showTasks(tasks: Task[]): void {
    tasks.forEach((todo, index) => {
        const mark = todo.done ? "[x]" : "[ ]";
        console.log(`${index + 1}. ${mark}${todo.title}`);
    });
}

function addTask(list: Task[], task: string): void{
    list.push({title: task, done: false});
}

function completeTask(list: Task[], number: number): void {
    if (isValidNumber(list, number) === false) {
        console.log("無効なタスク番号です");
        return;
    }
    list[number-1].done = true;
}

function deleteTask(list: Task[], number: number): void{
    if (isValidNumber(list, number) === false) {
        console.log("無効なタスク番号です");
        return;
    }
    list.splice(number-1, 1);
}

function isValidNumber(list: Task[], number: number): boolean {
    return 1 <= number && number <= list.length;
}

// addTask(tasks, "ゲームやる");
// showTasks(tasks);

// completeTask(tasks, 1);
// showTasks(tasks);

// deleteTask(tasks, 9);
// showTasks(tasks);

// console.log(isValidNumber(tasks, 0));
// console.log(isValidNumber(tasks, 1));
// console.log(isValidNumber(tasks, 3));
// console.log(isValidNumber(tasks, 4));

deleteTask(tasks, 0);
completeTask(tasks, 9);
completeTask(tasks, 1);
deleteTask(tasks, 2);
showTasks(tasks);