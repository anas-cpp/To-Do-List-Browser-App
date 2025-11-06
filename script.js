// =========================
// 🔥 Firebase Initialization
// =========================
var firebaseConfig = {
  apiKey: "AIzaSyDAEe8NZymfg8qbrYKB5L4wzodnsLAO69A",
  authDomain: "to-do-app-b8625.firebaseapp.com",
  databaseURL: "https://to-do-app-b8625-default-rtdb.firebaseio.com/",
  projectId: "to-do-app-b8625",
  storageBucket: "to-do-app-b8625.firebasestorage.app",
  messagingSenderId: "646394713401",
  appId: "1:646394713401:web:ea3d68be8db93798e744e8"
};

firebase.initializeApp(firebaseConfig);
var db = firebase.database();

// =========================
// Variables
// =========================
var editId = null;

// =========================
// Show / Hide Popup
// =========================
function showPopup() {
  document.getElementById("popup").style.display = "flex";
  document.getElementById("taskName").value = "";
  document.getElementById("taskDesc").value = "";
  document.getElementById("taskPriority").value = "low";
  editId = null;
}

function hidePopup() {
  document.getElementById("popup").style.display = "none";
}

// =========================
// Add / Update Task
// =========================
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

  if (editId) {
    // Update existing task
    db.ref("tasks/" + editId).update(task);
  } else {
    // Add new task with unique ID
    db.ref("tasks").push(task);
  }

  hidePopup();
}

// =========================
// Display Tasks in Real Time
// =========================
db.ref("tasks").on("value", function(snapshot) {
  var list = document.getElementById("taskList");
  list.innerHTML = "";

  snapshot.forEach(function(childSnapshot) {
    var id = childSnapshot.key;
    var task = childSnapshot.val();

    var li = document.createElement("li");
    li.className = "task-item";
    if (task.done) li.className += " done";

    var heading = document.createElement("h3");
    heading.innerHTML = task.name;

    var para = document.createElement("p");
    para.innerHTML = task.desc;

    var prioritySpan = document.createElement("span");
    prioritySpan.className = "priority";
    prioritySpan.innerHTML = "Priority: " + task.priority;

    var btnContainer = document.createElement("div");
    btnContainer.className = "btn-container";

    var editBtn = document.createElement("button");
    editBtn.innerHTML = "✏ Edit";
    editBtn.onclick = (function(id, task) {
      return function() {
        editTask(id, task);
      };
    })(id, task);

    var doneBtn = document.createElement("button");
    doneBtn.innerHTML = task.done ? "↩ Undo" : "✔ Done";
    doneBtn.onclick = (function(id, task) {
      return function() {
        markDone(id, task.done);
      };
    })(id, task);

    var deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑 Delete";
    deleteBtn.onclick = (function(id) {
      return function() {
        deleteTask(id);
      };
    })(id);

    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(doneBtn);
    btnContainer.appendChild(deleteBtn);

    li.appendChild(heading);
    li.appendChild(para);
    li.appendChild(prioritySpan);
    li.appendChild(btnContainer);

    list.appendChild(li);
  });
});

// =========================
// Edit Task
// =========================
function editTask(id, task) {
  document.getElementById("taskName").value = task.name;
  document.getElementById("taskDesc").value = task.desc;
  document.getElementById("taskPriority").value = task.priority;
  editId = id;
  document.getElementById("popup").style.display = "flex";
}

// =========================
// Mark Done / Undo
// =========================
function markDone(id, currentStatus) {
  var newStatus = !currentStatus;
  db.ref("tasks/" + id).update({ done: newStatus });
}

// =========================
// Delete Single Task
// =========================
function deleteTask(id) {
  db.ref("tasks/" + id).remove();
}

// =========================
// Delete All Tasks
// =========================
function deleteAllTasks() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    db.ref("tasks").remove();
  }
}

// =========================
// Button Events
// =========================
document.getElementById("addTaskBtn").onclick = showPopup;
document.getElementById("cancelBtn").onclick = hidePopup;
document.getElementById("saveTaskBtn").onclick = saveTask;
document.getElementById("deleteAllBtn").onclick = deleteAllTasks;
