import mongoose from 'mongoose';

const MONGO_URI= process.env.MONGO_URI;

if (!MONGO_URI) {
    throw new Error('MONGO_URI is not defined');
}

const connectToDatabase = async () => {
    try{
        if(mongoose.connection.readyState>=1){
            return;
        }
        return  await mongoose.connect(MONGO_URI!);
    }
    catch(err:any){
        console.error('Error connecting to MongoDB:', err.message);
        throw err;
    }
}
export {connectToDatabase};




