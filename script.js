const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

document.addEventListener('DOMContentLoaded', getTasks);

addBtn.addEventListener('click', () => {
    const taskText = input.value.trim();
    if (taskText === '') return;
    
    const taskObj = { text: taskText, completed: false };
    createTaskElement(taskObj);
    saveLocalTask(taskObj);
    input.value = '';
});

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addBtn.click();
});

function createTaskElement(task) {
    const li = document.createElement('li');
    if (task.completed) li.classList.add('completed');

    li.innerHTML = `
        <span class="task-text">${task.text}</span>
        <button class="delete-btn">Delete</button>
    `;

    li.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') {
            li.classList.toggle('completed');
            updateLocalStatus(task.text);
        }
    });

    li.querySelector('.delete-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        li.classList.add('removing');
        li.addEventListener('animationend', () => {
            li.remove();
            removeLocalTask(task.text);
        });
    });

    todoList.insertBefore(li, todoList.firstChild);
}

/* Local Storage Functions */

function saveLocalTask(task) {
    let tasks = localStorage.getItem('tasks') 
        ? JSON.parse(localStorage.getItem('tasks')) 
        : [];
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getTasks() {
    let tasks = localStorage.getItem('tasks') 
        ? JSON.parse(localStorage.getItem('tasks')) 
        : [];
    tasks.forEach(task => createTaskElement(task));
}

function removeLocalTask(taskText) {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    const filteredTasks = tasks.filter(t => t.text !== taskText);
    localStorage.setItem('tasks', JSON.stringify(filteredTasks));
}

function updateLocalStatus(taskText) {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    tasks.forEach(t => {
        if (t.text === taskText) t.completed = !t.completed;
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}