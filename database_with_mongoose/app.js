import express from "express";
import mongoose from "mongoose";
import authRoutes from './routes/auth.routes.js'
const app = express();

const port = 8080;

app.use(express.json());

app.use('/auth', authRoutes);

async function connectDB() {
  try {
    await mongoose.connect('mongodb+srv://UsmanNadiry:nadiry2025@cluster0.wtqyrj6.mongodb.net/?appName=Cluster0')
    console.log('Mongodb connected')
  } catch (error) {
    console.log("Unable to connect to mongodb.", err)
  }
}

connectDB();
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
