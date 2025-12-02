import './styles.css';
import Todo from './modules/todo.js';
import Project from './modules/project.js';
import Storage from './modules/storage.js';
import UI from './modules/ui.js';

class App {
    constructor() {
        this.projects = [];
        this.currentProject = null;
        this.init();
    }

    init() {
        this.loadData();
        this.setupEventListeners();
        this.render();
    }

    loadData() {
        const savedProjects = Storage.loadProjects();
        
        if (savedProjects && savedProjects.length > 0) {
            this.projects = savedProjects;
            const savedProjectId = Storage.loadCurrentProjectId();
            this.currentProject = this.projects.find(p => p.id === savedProjectId) || this.projects[0];
        } else {
            // Create default project
            const defaultProject = new Project('Default');
            this.projects.push(defaultProject);
            this.currentProject = defaultProject;
            this.saveData();
        }
    }

    saveData() {
        Storage.saveProjects(this.projects);
        if (this.currentProject) {
            Storage.saveCurrentProjectId(this.currentProject.id);
        }
    }

    setupEventListeners() {
        // Add Todo button
        document.getElementById('add-todo-btn').addEventListener('click', () => {
            UI.showTodoModal(false);
        });

        // Add Project button
        document.getElementById('add-project-btn').addEventListener('click', () => {
            UI.showProjectModal();
        });

        // Todo form submission
        document.getElementById('todo-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleTodoSubmit();
        });

        // Project form submission
        document.getElementById('project-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleProjectSubmit();
        });

        // Modal close buttons
        document.getElementById('close-modal').addEventListener('click', () => {
            UI.hideTodoModal();
        });

        document.getElementById('cancel-btn').addEventListener('click', () => {
            UI.hideTodoModal();
        });

        document.getElementById('close-project-modal').addEventListener('click', () => {
            UI.hideProjectModal();
        });

        document.getElementById('cancel-project-btn').addEventListener('click', () => {
            UI.hideProjectModal();
        });

        // Close modals when clicking outside
        document.getElementById('todo-modal').addEventListener('click', (e) => {
            if (e.target.id === 'todo-modal') {
                UI.hideTodoModal();
            }
        });

        document.getElementById('project-modal').addEventListener('click', (e) => {
            if (e.target.id === 'project-modal') {
                UI.hideProjectModal();
            }
        });

        // Todo actions (using event delegation)
        document.getElementById('todos-list').addEventListener('click', (e) => {
            const todoId = e.target.dataset.todoId;
            
            if (e.target.classList.contains('todo-checkbox')) {
                this.toggleTodoComplete(todoId);
            } else if (e.target.classList.contains('btn-edit')) {
                this.editTodo(todoId);
            } else if (e.target.classList.contains('btn-delete')) {
                this.deleteTodo(todoId);
            }
        });

        // Project selection and deletion
        document.getElementById('projects-list').addEventListener('click', (e) => {
            const projectId = e.target.dataset.projectId;
            
            if (e.target.classList.contains('delete-project')) {
                this.deleteProject(projectId);
            }
        });

        // Custom event for project selection
        document.addEventListener('projectSelected', (e) => {
            this.selectProject(e.detail.projectId);
        });
    }

    handleTodoSubmit() {
        const formData = UI.getTodoFormData();
        
        if (formData.editId) {
            // Edit existing todo
            const todo = this.currentProject.getTodo(formData.editId);
            if (todo) {
                todo.edit(
                    formData.title,
                    formData.description,
                    formData.dueDate,
                    formData.priority,
                    formData.notes
                );
            }
        } else {
            // Create new todo
            const newTodo = new Todo(
                formData.title,
                formData.description,
                formData.dueDate,
                formData.priority,
                formData.notes
            );
            this.currentProject.addTodo(newTodo);
        }

        this.saveData();
        UI.hideTodoModal();
        this.render();
    }

    handleProjectSubmit() {
        const formData = UI.getProjectFormData();
        const newProject = new Project(formData.name);
        this.projects.push(newProject);
        this.currentProject = newProject;
        this.saveData();
        UI.hideProjectModal();
        this.render();
    }

    toggleTodoComplete(todoId) {
        const todo = this.currentProject.getTodo(todoId);
        if (todo) {
            todo.toggleComplete();
            this.saveData();
            this.render();
        }
    }

    editTodo(todoId) {
        const todo = this.currentProject.getTodo(todoId);
        if (todo) {
            UI.showTodoModal(true, todo);
        }
    }

    deleteTodo(todoId) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.currentProject.removeTodo(todoId);
            this.saveData();
            this.render();
        }
    }

    selectProject(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (project) {
            this.currentProject = project;
            this.saveData();
            this.render();
        }
    }

    deleteProject(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        
        if (project.name === 'Default') {
            alert('Cannot delete the default project!');
            return;
        }

        if (confirm(`Are you sure you want to delete project "${project.name}"?`)) {
            this.projects = this.projects.filter(p => p.id !== projectId);
            
            if (this.currentProject.id === projectId) {
                this.currentProject = this.projects[0];
            }
            
            this.saveData();
            this.render();
        }
    }

    render() {
        UI.displayProjects(this.projects, this.currentProject.id);
        UI.displayTodos(this.currentProject.getAllTodos(), this.currentProject.name);
    }
}

// Initialize the app
const app = new App();
