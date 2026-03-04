import mongoose from 'mongoose'

export default async function connectDB() {
    try {
        if (mongoose.connection.readyState === 1) return
        await mongoose.connect(process.env.MONGODBURL)
        console.log('DB connected');
    } catch (error) {
        console.log(error);
        console.log('Not able to connect to DB');
        process.exit(1)
    }
} 