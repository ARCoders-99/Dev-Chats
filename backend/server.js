import express from 'express';
import dotenv from 'dotenv';
import authRoutes from "./src/Routes/auth.js";
import messageRoutes from "./src/Routes/message.js";

dotenv.config();

const PORT = process.env.PORT || 3000;
const app = express();

app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);

app.listen(PORT, ()=>console.log(`Server is running on port ${PORT}`)
    
)