import express from "express";
import { Student } from "./models/student.model.js";
import ApiResponse from "./utils/ApiResponse.js";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
    res.json({
        message: "Backend running successfully"
    });
});

app.post("/student", async (req, res) => {
    const student = await Student.create(req.body);

    res.status(201).json(
        new ApiResponse(
            201,
            student,
            "Student created successfully"
        )
    );
});

export default app;