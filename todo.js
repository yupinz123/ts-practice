const tasks = ["牛乳を買う", "レポートを出す", "部屋を片付ける"];
function showTasks(tasks) {
    tasks.forEach((todo, index) => {
        // console.log(index + 1 + ". " + todo);
        console.log(`${index + 1}. ${todo}`);
    });
}

function addTask(list, task) {
    list.push(task);
}

addTask(tasks, "ゲームやる");
showTasks(tasks);