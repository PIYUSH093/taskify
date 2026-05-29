const todoInput =
document.getElementById("todoInput");

const addBtn =
document.getElementById("addBtn");

const todoList =
document.getElementById("todoList");

const priorityInput =
document.getElementById("priority");

const dueDateInput =
document.getElementById("dueDate");

const searchInput =
document.getElementById("searchInput");

const filterStatus =
document.getElementById("filterStatus");

const totalTasks =
document.getElementById("totalTasks");

const completedTasks =
document.getElementById("completedTasks");

const pendingTasks =
document.getElementById("pendingTasks");

const progressFill =
document.getElementById("progressFill");

const progressPercent =
document.getElementById("progressPercent");

const sidebarItems =
document.querySelectorAll(".sidebar li");

const settingsBtn =
document.getElementById("settingsBtn");

const settingsPanel =
document.getElementById("settingsPanel");

const closeSettings =
document.getElementById("closeSettings");

const toggleTheme =
document.getElementById("toggleTheme");

const clearTasks =
document.getElementById("clearTasks");

const statisticsBtn =
document.getElementById("statisticsBtn");

let todos =
JSON.parse(localStorage.getItem("todos"))
|| [];

let currentView = "all";


const today = new Date();

const yyyy = today.getFullYear();

const mm = String(
today.getMonth() + 1
).padStart(2,"0");

const dd = String(
today.getDate()
).padStart(2,"0");

dueDateInput.value =
`${yyyy}-${mm}-${dd}`;


function updateClock(){

  document.getElementById("clock")
  .textContent =
  new Date().toLocaleTimeString();
}

setInterval(updateClock,1000);

updateClock();


function saveTodos(){

  localStorage.setItem(
    "todos",
    JSON.stringify(todos)
  );
}


function updateStats(){

  const completed =
  todos.filter(
    t => t.completed
  ).length;

  totalTasks.textContent =
  todos.length;

  completedTasks.textContent =
  completed;

  pendingTasks.textContent =
  todos.length - completed;

  const progress =
  todos.length === 0
  ? 0
  : Math.round(
    (completed / todos.length) * 100
  );

  progressFill.style.width =
  `${progress}%`;

  progressPercent.textContent =
  `${progress}%`;
}


function renderTodos(){

  todoList.innerHTML = "";

  let filtered = [...todos];

  const search =
  searchInput.value.toLowerCase();

  filtered =
  filtered.filter(todo =>
    todo.text.toLowerCase()
    .includes(search)
  );

  if(filterStatus.value === "active"){

    filtered =
    filtered.filter(
      t => !t.completed
    );
  }

  if(filterStatus.value === "completed"){

    filtered =
    filtered.filter(
      t => t.completed
    );
  }

  if(currentView === "important"){

    filtered =
    filtered.filter(
      t => t.priority === "High"
    );
  }

  if(currentView === "completed"){

    filtered =
    filtered.filter(
      t => t.completed
    );
  }

  if(filtered.length === 0){

    todoList.innerHTML =
    "<h2>No Tasks Found 😔</h2>";

    updateStats();

    return;
  }

  filtered.forEach(todo => {

    const li =
    document.createElement("li");

    li.className =
    `todo ${
      todo.completed
      ? "completed"
      : ""
    }`;

    li.innerHTML = `

      <div class="todo-left">

        <input type="checkbox"
        ${todo.completed ? "checked" : ""}>

        <div>

          <h3>${todo.text}</h3>

          <div class="todo-meta">

            <span class="
            priority
            ${todo.priority.toLowerCase()}
            ">
              ${todo.priority}
            </span>

            <span>
              📅 ${todo.date}
            </span>

          </div>

        </div>

      </div>

      <div class="todo-actions">

        <button class="
        action-btn edit">
        ✏️
        </button>

        <button class="
        action-btn delete">
        🗑️
        </button>

      </div>
    `;

    li.querySelector("input")
    .addEventListener(
      "change",
      e => {

      todo.completed =
      e.target.checked;

      saveTodos();

      renderTodos();
    });

    li.querySelector(".delete")
    .addEventListener(
      "click",
      () => {

      todos =
      todos.filter(
        t => t.id !== todo.id
      );

      saveTodos();

      renderTodos();
    });

    li.querySelector(".edit")
    .addEventListener(
      "click",
      () => {

      const updated =
      prompt(
        "Edit Task",
        todo.text
      );

      if(updated){

        todo.text = updated;

        saveTodos();

        renderTodos();
      }
    });

    todoList.appendChild(li);

  });

  updateStats();
}


function addTodo(){

  const text =
  todoInput.value.trim();

  if(!text) return;

  todos.unshift({

    id:Date.now(),

    text,

    priority:
    priorityInput.value,

    date:
    dueDateInput.value,

    completed:false

  });

  todoInput.value = "";

  saveTodos();

  renderTodos();
}

addBtn.addEventListener(
  "click",
  addTodo
);

todoInput.addEventListener(
  "keypress",
  e => {

  if(e.key === "Enter"){

    addTodo();
  }

});

searchInput.addEventListener(
  "input",
  renderTodos
);

filterStatus.addEventListener(
  "change",
  renderTodos
);


sidebarItems.forEach(item => {

  item.addEventListener(
    "click",
    () => {

    sidebarItems.forEach(li =>
      li.classList.remove("active")
    );

    item.classList.add("active");

    const text =
    item.textContent
    .toLowerCase();

    if(text.includes("dashboard")){

      currentView = "all";
    }

    if(text.includes("all tasks")){

      currentView = "all";
    }

    if(text.includes("important")){

      currentView = "important";
    }

    if(text.includes("completed")){

      currentView = "completed";
    }

    renderTodos();

  });

});


statisticsBtn.addEventListener(
  "click",
  () => {

  alert(`
📊 Statistics

Total Tasks:
${todos.length}

Completed:
${todos.filter(
t => t.completed
).length}

Pending:
${todos.filter(
t => !t.completed
).length}
  `);

});


settingsBtn.addEventListener(
  "click",
  () => {

  settingsPanel.style.display =
  "flex";

});

closeSettings.addEventListener(
  "click",
  () => {

  settingsPanel.style.display =
  "none";

});


toggleTheme.addEventListener(
  "click",
  () => {

  document.body.classList
  .toggle("light");

});


clearTasks.addEventListener(
  "click",
  () => {

  const confirmDelete =
  confirm(
    "Delete all tasks?"
  );

  if(confirmDelete){

    todos = [];

    saveTodos();

    renderTodos();

    settingsPanel.style.display =
    "none";
  }

});

renderTodos();