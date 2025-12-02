class Todo {
    constructor(title, description, dueDate, priority, notes = '') {
        this.id = Date.now().toString();
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
        this.completed = false;
    }

    toggleComplete() {
        this.completed = !this.completed;
    }

    setPriority(priority) {
        this.priority = priority;
    }

    edit(title, description, dueDate, priority, notes) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
    }

    // Convert to plain object for storage
    toJSON() {
        return {
            id: this.id,
            title: this.title,
            description: this.description,
            dueDate: this.dueDate,
            priority: this.priority,
            notes: this.notes,
            completed: this.completed
        };
    }

    // Recreate Todo from plain object
    static fromJSON(obj) {
        const todo = new Todo(
            obj.title,
            obj.description,
            obj.dueDate,
            obj.priority,
            obj.notes
        );
        todo.id = obj.id;
        todo.completed = obj.completed;
        return todo;
    }
}

export default Todo;
