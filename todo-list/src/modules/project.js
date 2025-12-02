import Todo from './todo.js';

class Project {
    constructor(name) {
        this.id = Date.now().toString();
        this.name = name;
        this.todos = [];
    }

    addTodo(todo) {
        this.todos.push(todo);
    }

    removeTodo(todoId) {
        this.todos = this.todos.filter(todo => todo.id !== todoId);
    }

    getTodo(todoId) {
        return this.todos.find(todo => todo.id === todoId);
    }

    getAllTodos() {
        return this.todos;
    }

    // Convert to plain object for storage
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            todos: this.todos.map(todo => todo.toJSON())
        };
    }

    // Recreate Project from plain object
    static fromJSON(obj) {
        const project = new Project(obj.name);
        project.id = obj.id;
        project.todos = obj.todos.map(todoData => Todo.fromJSON(todoData));
        return project;
    }
}

export default Project;
