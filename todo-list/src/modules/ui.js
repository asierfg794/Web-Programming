import { format, parseISO } from 'date-fns';

const UI = (() => {
    const elements = {
        projectsList: document.getElementById('projects-list'),
        todosList: document.getElementById('todos-list'),
        projectTitle: document.getElementById('project-title'),
        todoModal: document.getElementById('todo-modal'),
        projectModal: document.getElementById('project-modal'),
        todoForm: document.getElementById('todo-form'),
        projectForm: document.getElementById('project-form'),
        modalTitle: document.getElementById('modal-title')
    };

    const displayProjects = (projects, currentProjectId) => {
        elements.projectsList.innerHTML = '';
        
        projects.forEach(project => {
            const projectDiv = document.createElement('div');
            projectDiv.classList.add('project-item');
            if (project.id === currentProjectId) {
                projectDiv.classList.add('active');
            }
            
            projectDiv.innerHTML = `
                <span class="project-name">${project.name}</span>
                ${project.name !== 'Default' ? '<button class="delete-project" data-project-id="' + project.id + '">×</button>' : ''}
            `;
            
            projectDiv.addEventListener('click', (e) => {
                if (!e.target.classList.contains('delete-project')) {
                    const event = new CustomEvent('projectSelected', { 
                        detail: { projectId: project.id } 
                    });
                    document.dispatchEvent(event);
                }
            });

            elements.projectsList.appendChild(projectDiv);
        });
    };

    const displayTodos = (todos, projectName) => {
        elements.projectTitle.textContent = projectName;
        elements.todosList.innerHTML = '';

        if (todos.length === 0) {
            elements.todosList.innerHTML = `
                <div class="empty-state">
                    <h3>No tasks yet</h3>
                    <p>Click "New Task" to add your first todo!</p>
                </div>
            `;
            return;
        }

        todos.forEach(todo => {
            const todoDiv = document.createElement('div');
            todoDiv.classList.add('todo-item');
            if (todo.completed) {
                todoDiv.classList.add('completed');
            }

            const formattedDate = format(parseISO(todo.dueDate), 'MMM dd, yyyy');
            
            todoDiv.innerHTML = `
                <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} data-todo-id="${todo.id}">
                <div class="todo-content">
                    <div class="todo-header">
                        <span class="todo-title">${todo.title}</span>
                        <span class="priority-badge priority-${todo.priority}">${todo.priority}</span>
                    </div>
                    <div class="todo-date">📅 ${formattedDate}</div>
                </div>
                <div class="todo-actions">
                    <button class="btn-icon btn-edit" data-todo-id="${todo.id}">✏️</button>
                    <button class="btn-icon btn-delete" data-todo-id="${todo.id}">🗑️</button>
                </div>
            `;

            elements.todosList.appendChild(todoDiv);
        });
    };

    const showTodoModal = (editMode = false, todo = null) => {
        elements.todoModal.classList.add('active');
        elements.modalTitle.textContent = editMode ? 'Edit Task' : 'New Task';

        if (editMode && todo) {
            document.getElementById('todo-title').value = todo.title;
            document.getElementById('todo-description').value = todo.description;
            document.getElementById('todo-date').value = todo.dueDate;
            document.getElementById('todo-priority').value = todo.priority;
            document.getElementById('todo-notes').value = todo.notes;
            elements.todoForm.dataset.editId = todo.id;
        } else {
            elements.todoForm.reset();
            delete elements.todoForm.dataset.editId;
            // Set default date to today
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('todo-date').value = today;
        }
    };

    const hideTodoModal = () => {
        elements.todoModal.classList.remove('active');
        elements.todoForm.reset();
    };

    const showProjectModal = () => {
        elements.projectModal.classList.add('active');
        elements.projectForm.reset();
    };

    const hideProjectModal = () => {
        elements.projectModal.classList.remove('active');
        elements.projectForm.reset();
    };

    const getTodoFormData = () => {
        return {
            title: document.getElementById('todo-title').value,
            description: document.getElementById('todo-description').value,
            dueDate: document.getElementById('todo-date').value,
            priority: document.getElementById('todo-priority').value,
            notes: document.getElementById('todo-notes').value,
            editId: elements.todoForm.dataset.editId || null
        };
    };

    const getProjectFormData = () => {
        return {
            name: document.getElementById('project-name').value
        };
    };

    return {
        displayProjects,
        displayTodos,
        showTodoModal,
        hideTodoModal,
        showProjectModal,
        hideProjectModal,
        getTodoFormData,
        getProjectFormData
    };
})();

export default UI;
