const MongoDBProvider = require('./MongoDBProvider');
const SupabaseProvider = require('./SupabaseProvider');

function createDatabaseProvider() {
    const dbType = process.env.DB_TYPE?.toLowerCase();

    if (dbType === 'mongodb') {
        return new MongoDBProvider();
    } else if (dbType === 'supabase') {
        return new SupabaseProvider();
    } else {
        throw new Error('Invalid DB_TYPE in .env file. Must be "mongodb" or "supabase".');
    }
}

module.exports = createDatabaseProvider;