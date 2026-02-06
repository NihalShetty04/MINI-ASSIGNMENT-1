let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(status) {
  const text = prompt("Enter task");

  if (!text) return;

  tasks.push({
    id: Date.now(),
    text: text,
    status: status
  });

  render();
}

function render() {

  ["todo", "doing", "done"].forEach(id => {
    document.getElementById(id).innerHTML = "";
  });

  tasks.forEach(task => {

    const div = document.createElement("div");
    div.className = "task";
    div.innerText = task.text;
    div.draggable = true;

    div.addEventListener("dragstart", function (e) {
      e.dataTransfer.setData("id", task.id);
    });

    document.getElementById(task.status).appendChild(div);
  });

  saveTasks();
}

document.querySelectorAll(".tasks").forEach(col => {

  col.addEventListener("dragover", e => e.preventDefault());

  col.addEventListener("drop", function (e) {

    const id = e.dataTransfer.getData("id");

    tasks.forEach(task => {
      if (task.id == id) task.status = col.id;
    });

    render();
  });

});

render();
