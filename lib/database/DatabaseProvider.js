// Base class defining the methods that both databases must implement
class DatabaseProvider {
    async getTodos() { throw new Error('Method not implemented.'); }
    async createTodo(text) { throw new Error('Method not implemented.'); }
    async updateTodo(id, text, completed) { throw new Error('Method not implemented.'); }
    async deleteTodo(id) { throw new Error('Method not implemented.'); }
}

module.exports = DatabaseProvider;