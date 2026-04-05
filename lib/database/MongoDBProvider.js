const mongoose = require('mongoose');
const DatabaseProvider = require('./DatabaseProvider');
const Todo = require('./models/mongoModels');

class MongoDBProvider extends DatabaseProvider {
    constructor() {
        super();
        mongoose.connect(process.env.MONGO_URI)
            .then(() => console.log('Connected to MongoDB Atlas'))
            .catch(err => console.error('MongoDB connection error:', err));
    }

    async getTodos() {
        const todos = await Todo.find().lean();
        return todos.map(todo => ({
            id: todo._id.toString(),
            text: todo.text,
            completed: todo.completed
        }));
    }

    async createTodo(text) {
        await new Todo({ text }).save();
    }

    async updateTodo(id, text, completed) {
        await Todo.findByIdAndUpdate(id, { text, completed });
    }

    async deleteTodo(id) {
        await Todo.findByIdAndDelete(id);
    }
}

module.exports = MongoDBProvider;