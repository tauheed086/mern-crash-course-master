
import dotenv from 'dotenv';
import express from "express";
import path from "path";
import { fileURLToPath } from 'url';
import fs from 'fs';

// compute __dirname for ESM and load .env from project root (one level up from backend)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });
const resolvedEnvPath = path.resolve(__dirname, '..', '.env');
console.log('Resolved .env path:', resolvedEnvPath);
console.log('.env exists?', fs.existsSync(resolvedEnvPath));
console.log('process.cwd():', process.cwd());

import { connectDB } from "./config/db.js";
import productRoutes from "./routes/product.route.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json()); // allows us to accept JSON data in the req.body

app.use("/api/products", productRoutes);

if (process.env.NODE_ENV === "production") {
	app.use(express.static(path.join(__dirname, "/frontend/dist")));
	app.get("*", (req, res) => {
		res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
	});
}

app.listen(PORT, () => {
	connectDB();
	console.log("Server started at http://localhost:" + PORT);
});
