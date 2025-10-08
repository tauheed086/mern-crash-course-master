import mongoose from "mongoose";

export const connectDB = async () => {
	try {
		if (!process.env.MONGO_URI || typeof process.env.MONGO_URI !== 'string' || process.env.MONGO_URI.trim() === '') {
			console.error('MONGO_URI is not set or is not a valid string. Check your .env file and ensure it is loaded before connectDB() is called.');
			console.error('Current process.cwd():', process.cwd());
			console.error('Contents of process.env.MONGO_URI (raw):', process.env.MONGO_URI);
			throw new Error('MONGO_URI is undefined or invalid');
		}

		console.log("MONGO_URI:", process.env.MONGO_URI);
		const conn = await mongoose.connect(process.env.MONGO_URI);
		console.log(`MongoDB Connected: ${conn.connection.host}`);
	} catch (error) {
		console.error(`Error: ${error.message}`);
		process.exit(1); // process code 1 code means exit with failure, 0 means success
	}
};
