import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import TodoModel from "./server/models/todoSchema.js";
import dotenv from "dotenv";

const app = express();
const PORT = process.env.PORT || 5000;
dotenv.config();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

mongoose
  .connect(process.env.MONGODB_URI)
  .then((res) => {
    console.log("Connected to Mongoose.");
  })
  .catch((error) => {
    console.log("Error", error);
  });

app.get("/", (req, res) => {
  res.send("Welcome to Server!");
});

app.post("/createTodo", async (req, res) => {
  try {
    const body = req.body;
    const data = await TodoModel.create(body);
    res.json({ message: "Successfully Created!", data: data, status: true });
  } catch (error) {
    res.json({
      message: error.message || "Something went wrong!",
      status: false,
    });
  }
});

app.get("/getTodos", async (req, res) => {
  try {
    const data = await TodoModel.find().sort({ createdAt: -1 });
    res.json({
      message: "Successfully got the data",
      data: data,
      status: true,
    });
  } catch (error) {
    res.json({
      message: error.message || "Something went wrong!",
      status: false,
    });
  }
});

app.put("/updateTodo/:id", async (req, res) => {
  try {
    const todoId = req.params.id;
    const body = req.body;
    const data = await TodoModel.findByIdAndUpdate(todoId, body, {
      new: true,
    });
    if (!data) {
      return res.status(404).json({
        message: "Todo not found",
        status: false,
      });
    }

    res.json({
      message: "Successfully updated",
      data: data,
      status: true,
    });
  } catch (error) {
    res.json({
      message: error.message || "Something went wrong!",
      status: false,
    });
  }
});

app.delete("/deleteTodo/:id", async (req, res) => {
  try {
    const todoId = req.params.id;
    await TodoModel.findByIdAndDelete(todoId);
    res.json({
      message: `User deleted`,
      data: null,
      status: true,
    });
  } catch (error) {
    console.log(error);
  }
});

app.listen(PORT, () => {
  console.log(` server running on http://localhost:${PORT}`);
});
