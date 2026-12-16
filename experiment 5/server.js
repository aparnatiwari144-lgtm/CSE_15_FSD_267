const express = require('express');

const app = express();

// Middleware
app.use(express.json());

// Temporary Student Database
let students = [
    {
        id: 1,
        name: "Aparna",
        branch: "CSE"
    }
];

// 1. GET Route - Read Students
app.get('/students', (req, res) => {
    res.json(students);
});

// 2. POST Route - Add New Student
app.post('/students', (req, res) => {
    const newStudent = req.body;

    students.push(newStudent);

    res.send("Student added successfully!");
});

// 3. PUT Route - Update Student
app.put('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (student) {
        student.name = req.body.name;
        student.branch = req.body.branch;

        res.send("Student updated successfully!");
    } else {
        res.status(404).send("Student not found");
    }
});

// 4. DELETE Route - Delete Student
app.delete('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    const studentExists = students.some(s => s.id === id);

    if (studentExists) {
        students = students.filter(s => s.id !== id);
        res.send("Student deleted successfully!");
    } else {
        res.status(404).send("Student not found");
    }
});

// Start Server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});