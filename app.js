const addTaskBtn = document.getElementById("addTaskBtn");
const closeModal = document.getElementById("closeModal");
const modal = document.getElementById("modal");
const taskForm = document.getElementById("taskForm");

const todo = document.getElementById("todo");
const todoCount = document.getElementById("todoCount");
const doingCount = document.getElementById("doingCount");
const doneCount = document.getElementById("doneCount");

// Inicialização do sistema
console.log("Kanban Corporativo iniciado.");

function updateCounters() {
    todoCount.textContent = todo.children.length;
    doingCount.textContent = document.getElementById("doing").children.length;
    doneCount.textContent = document.getElementById("done").children.length;
}

addTaskBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
});

closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.classList.add("hidden");
    }
});

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.getElementById("taskTitle").value.trim();
    const description = document.getElementById("taskDescription").value.trim();
    const priority = document.getElementById("taskPriority").value;

    // Validação dos dados antes de salvar
    if (!title || !description) {
        alert("Preencha o título e a descrição da tarefa.");
        return;
    }

    const priorityNames = {
        high: "Alta",
        medium: "Média",
        low: "Baixa"
    };

    const task = document.createElement("article");
    task.classList.add("task");

    task.innerHTML = `
        <h3>${title}</h3>
        <p>${description}</p>
        <span class="priority ${priority}">
            ${priorityNames[priority]}
        </span>
    `;

    todo.appendChild(task);

    taskForm.reset();
    modal.classList.add("hidden");

    updateCounters();
});

updateCounters();   

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedPriority = button.dataset.priority;

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const tasks = document.querySelectorAll(".task");

        tasks.forEach((task) => {
            const priority = task.querySelector(".priority");

            if (selectedPriority === "all") {
                task.style.display = "block";
                return;
            }

            if (priority && priority.classList.contains(selectedPriority)) {
                task.style.display = "block";
            } else {
                task.style.display = "none";
            }
        });
    });
});