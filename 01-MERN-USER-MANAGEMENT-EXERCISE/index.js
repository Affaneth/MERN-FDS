require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoute");
const errorMiddleware = require("./middleware/errorMiddleware");
const app = express();
app.use(express.json());
app.get("/health", (req,res) => res.status(200).json({status:"OK",message:"Server is running"}));
app.use("/api/users", userRoutes);
app.use((req,res,next) => { const e=new Error("Route not found"); e.statusCode=404; next(e); });
app.use(errorMiddleware);
const PORT=process.env.PORT || 5000;
async function start(){ try { await connectDB(); app.listen(PORT,()=>console.log(`Server running on port ${PORT}`)); } catch(e){ console.error("Failed to start server:",e.message); process.exit(1); } }
start();
