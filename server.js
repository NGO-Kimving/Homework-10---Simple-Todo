require('dotenv').config();
const express = require('express');
const { engine } = require('express-handlebars');
const createDatabaseProvider = require('./lib/database/createDatabaseProvider');

const app = express();
const port = process.env.PORT || 3000;

// Initialize Database using the Factory
const db = createDatabaseProvider();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

// Routes
app.get('/', async (req, res) => {
    try {
        const todos = await db.getTodos();
        res.render('home', { todos, dbType: process.env.DB_TYPE });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error fetching todos");
    }
});

app.post('/todos', async (req, res) => {
    try {
        await db.createTodo(req.body.text);
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send("Error creating todo");
    }
});

app.post('/todos/:id/toggle', async (req, res) => {
    try {
        const { id } = req.params;
        const { text, completed } = req.body;
        const isCompleted = completed === 'true'; 
        await db.updateTodo(id, text, !isCompleted);
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send("Error updating todo");
    }
});

app.post('/todos/:id/delete', async (req, res) => {
    try {
        await db.deleteTodo(req.params.id);
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send("Error deleting todo");
    }
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port} using ${process.env.DB_TYPE}`);
});