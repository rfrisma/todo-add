// Select elements
const todoInput = document.querySelector(".todo-input");
const addBtn = document.querySelector(".add-btn");
const errorMessage = document.querySelector(".error-message");
const todoList = document.querySelector(".todo-list");
const pagination = document.querySelector(".pagination");

let todos = [];
let currentPage = 1;
const itemsPerPage = 5;

// Add Task
addBtn.addEventListener("click", () => {
    const taskText = todoInput.value.trim();

    if (taskText === "") {
        errorMessage.style.display = "block";
        errorMessage.textContent = "⚠ Please enter a task!";
        return;
    }

    errorMessage.style.display = "none";
    todos.push(taskText);
    todoInput.value = "";
    renderTodos();
});

// Render Tasks with Pagination
function renderTodos() {
    todoList.innerHTML = "";

    let start = (currentPage - 1) * itemsPerPage;
    let end = start + itemsPerPage;
    let paginatedTodos = todos.slice(start, end);

    paginatedTodos.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "todo-item";

        const span = document.createElement("span");
        span.className = "todo-text";
        span.textContent = task;

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", () => {
            const input = document.createElement("input");
            input.type = "text";
            input.value = task;
            span.innerHTML = "";
            span.appendChild(input);

            editBtn.style.display = "none";
            saveBtn.style.display = "inline-block";
        });

        // Save button
        const saveBtn = document.createElement("button");
        saveBtn.className = "save-btn";
        saveBtn.textContent = "Save";
        saveBtn.style.display = "none";

        saveBtn.addEventListener("click", () => {
            const newValue = span.querySelector("input").value.trim();
            if (newValue !== "") {
                todos[start + index] = newValue;
                renderTodos();
            }
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            todos.splice(start + index, 1);
            if ((currentPage - 1) * itemsPerPage >= todos.length) {
                currentPage = Math.max(1, currentPage - 1);
            }
            renderTodos();
        });

        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(saveBtn);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });

    renderPagination();
}

// Render Pagination
function renderPagination() {
    pagination.innerHTML = "";

    let totalPages = Math.ceil(todos.length / itemsPerPage);

    // Prev button
    const prevBtn = document.createElement("button");
    prevBtn.textContent = "Prev";
    prevBtn.className = "pagination-btn";
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            renderTodos();
        }
    });
    pagination.appendChild(prevBtn);

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement("button");
        pageBtn.textContent = i;
        pageBtn.className = "pagination-btn";
        if (i === currentPage) {
            pageBtn.style.backgroundColor = "#333";
        }
        pageBtn.addEventListener("click", () => {
            currentPage = i;
            renderTodos();
        });
        pagination.appendChild(pageBtn);
    }

    // Next button
    const nextBtn = document.createElement("button");
    nextBtn.textContent = "Next";
    nextBtn.className = "pagination-btn";
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
    nextBtn.addEventListener("click", () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderTodos();
        }
    });
    pagination.appendChild(nextBtn);
}

// Initial render
renderTodos();
