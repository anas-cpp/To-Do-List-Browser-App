var taskList = [];
var editIndex = -1;

function showPopup() {
  document.getElementById("popup").style.display = "flex";
  document.getElementById("taskName").value = "";
  document.getElementById("taskDesc").value = "";
  document.getElementById("taskPriority").value = "low";
  editIndex = -1;
}

function hidePopup() {
  document.getElementById("popup").style.display = "none";
}

function saveTask() {
  var name = document.getElementById("taskName").value;
  var desc = document.getElementById("taskDesc").value;
  var priority = document.getElementById("taskPriority").value;

  if (name === "") {
    alert("Please enter a task name!");
    return;
  }

  var task = {
    name: name,
    desc: desc,
    priority: priority,
    done: false
  };

  if (editIndex === -1) {
    taskList.push(task);
  } else {
    taskList[editIndex] = task;
  }

  displayTasks();
  hidePopup();
}

function displayTasks() {
  var list = document.getElementById("taskList");
  list.innerHTML = "";

  for (var i = 0; i < taskList.length; i++) {
    var task = taskList[i];

    var li = document.createElement("li");
    li.className = "task-item";
    if (task.done) {
      li.className += " done";
    }

    var heading = document.createElement("h3");
    heading.innerHTML = task.name;

    var para = document.createElement("p");
    para.innerHTML = task.desc;

    var prioritySpan = document.createElement("span");
    prioritySpan.className = "priority";
    prioritySpan.innerHTML = "Priority: " + task.priority;

    var options = document.createElement("div");
    options.className = "options";
    options.innerHTML = "⋮";

    var menu = document.createElement("div");
    menu.className = "option-menu";

    var editBtn = document.createElement("button");
    editBtn.innerHTML = "Edit";
    editBtn.onclick = (function(index) {
      return function() {
        editTask(index);
      };
    })(i);

    var doneBtn = document.createElement("button");
    doneBtn.innerHTML = "Mark as Done";
    doneBtn.onclick = (function(index) {
      return function() {
        markDone(index);
      };
    })(i);

    menu.appendChild(editBtn);
    menu.appendChild(doneBtn);

    options.onclick = (function(m) {
      return function() {
        if (m.style.display === "block") {
          m.style.display = "none";
        } else {
          m.style.display = "block";
        }
      };
    })(menu);

    li.appendChild(heading);
    li.appendChild(para);
    li.appendChild(prioritySpan);
    li.appendChild(options);
    li.appendChild(menu);

    list.appendChild(li);
  }
}

function editTask(index) {
  var t = taskList[index];
  document.getElementById("taskName").value = t.name;
  document.getElementById("taskDesc").value = t.desc;
  document.getElementById("taskPriority").value = t.priority;
  editIndex = index;
  document.getElementById("popup").style.display = "flex";
}

function markDone(index) {
  taskList[index].done = !taskList[index].done;
  displayTasks();
}

document.getElementById("addTaskBtn").onclick = showPopup;
document.getElementById("cancelBtn").onclick = hidePopup;
document.getElementById("saveTaskBtn").onclick = saveTask;
