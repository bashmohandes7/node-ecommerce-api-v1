import mongoose from 'mongoose';
const dbConnection = () => mongoose.connect(process.env.DATABASE_URL || '').then((connection) => {
    console.log(`Connected to MongoDB: ${connection.connection.host}`);
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
    process.exit(1); // Exit the process with an error code
});
export default dbConnection;