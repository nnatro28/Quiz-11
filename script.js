const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const dueDateInput = document.getElementById("due-date");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

const saveToLocalStorage = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
}

const renderTodos = () => {
    todoList.innerHTML = "";
    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML =
        `<div class="result-text">
            <span class="todo-text">${todo.text}</span>
            <p class="due-text">Due: ${todo.dueDate}</p>
        </div>    
        <div class="actions">
            <button class="btn-check" onclick="doneBtnClickHandler(${todo.id})">DONE</button>
            <button class="btn-delete" onclick="deleteBtnClickHandler(${todo.id})">REMOVE</button>
        </div>`;

        todoList.appendChild(li);
    });
}

const deleteBtnClickHandler = (id) => {
    todos = todos.filter((todo) => todo.id !== id)
    saveToLocalStorage();
    renderTodos();
}

const doneBtnClickHandler = (id) => {
    todos = todos.map((todo)=>{
        if (todo.id === id){
            return{...todo,completed:!todo.completed};
        }
        return todo
    })

    saveToLocalStorage();
    renderTodos();
}

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputValue = todoInput.value.trim();
    if (inputValue === "") return;
    console.log(inputValue);

    const newTodo = {
        id: Date.now(),
        text: inputValue,
        completed: false,
        dueDate: dueDateInput.value,
    }
    todos.push(newTodo);
    console.log(todos);
    saveToLocalStorage();
    renderTodos();
})

renderTodos();