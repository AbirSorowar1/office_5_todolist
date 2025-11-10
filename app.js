document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-button');
    const taskList = document.getElementById('task-list');
    const emptyImage = document.getElementById('empty-image');

    const progressCircle = document.getElementById('progress-circle');
    const progressText = document.getElementById('progress-text');
    const progressCount = document.getElementById('progress-count');

    const showAllBtn = document.getElementById('show-all');
    const showActiveBtn = document.getElementById('show-active');
    const showCompletedBtn = document.getElementById('show-completed');
    const clearCompletedBtn = document.getElementById('clear-completed');

    const toggleEmptyState = () => {
        emptyImage.style.display = taskList.children.length === 0 ? 'block' : 'none';
    };

    const updateProgress = () => {
        const tasks = taskList.querySelectorAll('li');
        const total = tasks.length;
        const doneCount = Array.from(tasks).filter(li => li.querySelector('.checkbox').checked).length;

        const percent = total === 0 ? 0 : (doneCount / total) * 100;
        const offset = 100 - percent;

        progressCircle.style.strokeDashoffset = offset;

        progressText.textContent = doneCount === total && total !== 0 ? "Well done!" : "Keep going";
        progressCount.textContent = `${doneCount}/${total}`;
    };

    const addTask = (event) => {
        event.preventDefault();
        const taskText = taskInput.value.trim();
        if (!taskText) return;

        const li = document.createElement('li');
        li.className = 'flex items-center justify-between gap-2 bg-white/10 p-2 rounded mb-2';

        li.innerHTML = `
            <div class="flex items-center gap-2">
                <input type="checkbox" class="checkbox">
                <span class="task-text">${taskText}</span>
            </div>
            <div class="flex gap-2">
                <button class="edit-btn bg-blue-500 text-white px-2 py-1 rounded text-sm">Edit</button>
                <button class="delete-btn bg-red-500 text-white px-2 py-1 rounded text-sm">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
        taskInput.value = '';
        toggleEmptyState();
        updateProgress();

        const checkbox = li.querySelector('.checkbox');
        const taskSpan = li.querySelector('.task-text');

        checkbox.addEventListener('change', () => {
            taskSpan.style.textDecoration = checkbox.checked ? 'line-through' : 'none';
            taskSpan.style.opacity = checkbox.checked ? '0.6' : '1';
            updateProgress();
        });

        li.querySelector('.edit-btn').addEventListener('click', () => {
            const newText = prompt('Edit task:', taskSpan.textContent);
            if (newText !== null) taskSpan.textContent = newText.trim() || taskSpan.textContent;
        });

        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.remove();
            toggleEmptyState();
            updateProgress();
        });
    };

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask(e);
    });

    // Filter Buttons
    showAllBtn.addEventListener('click', () => {
        taskList.querySelectorAll('li').forEach(li => li.style.display = 'flex');
    });

    showActiveBtn.addEventListener('click', () => {
        taskList.querySelectorAll('li').forEach(li => {
            li.style.display = li.querySelector('.checkbox').checked ? 'none' : 'flex';
        });
    });

    showCompletedBtn.addEventListener('click', () => {
        taskList.querySelectorAll('li').forEach(li => {
            li.style.display = li.querySelector('.checkbox').checked ? 'flex' : 'none';
        });
    });

    // Clear Completed Tasks
    clearCompletedBtn.addEventListener('click', () => {
        taskList.querySelectorAll('li').forEach(li => {
            if (li.querySelector('.checkbox').checked) li.remove();
        });
        toggleEmptyState();
        updateProgress();
    });

    toggleEmptyState();
    updateProgress();
});
