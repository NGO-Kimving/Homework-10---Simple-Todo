const DatabaseProvider = require('./DatabaseProvider');
const supabase = require('./models/supabaseModels');

class SupabaseProvider extends DatabaseProvider {
    constructor() {
        super();
        console.log('Connected to Supabase PostgreSQL');
    }

    async getTodos() {
        const { data, error } = await supabase.from('todos').select('*').order('id', { ascending: true });
        if (error) throw error;
        return data;
    }

    async createTodo(text) {
        const { error } = await supabase.from('todos').insert([{ text, completed: false }]);
        if (error) throw error;
    }

    async updateTodo(id, text, completed) {
        const { error } = await supabase.from('todos').update({ text, completed }).eq('id', id);
        if (error) throw error;
    }

    async deleteTodo(id) {
        const { error } = await supabase.from('todos').delete().eq('id', id);
        if (error) throw error;
    }
}

module.exports = SupabaseProvider;