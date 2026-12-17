const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Array penyimpanan sementara
let todos = [
    { id: 1, text: "Belajar JavaScript", completed: false },
    { id: 2, text: "Mengerjakan tugas UIN", completed: false }
];

// GET: mengambil semua data
app.get("/api/todos", (req, res) => {
    res.json({
        success: true,
        data: todos
    });
});

// POST: menambahkan data baru
app.post("/api/todos", (req, res) => {
    const { text } = req.body;

    if (!text || !text.trim()) {
        return res.status(400).json({
            success: false,
            message: "Teks tidak boleh kosong"
        });
    }

    const newTodo = {
        id: todos.length > 0
            ? Math.max(...todos.map(todo => todo.id)) + 1
            : 1,
        text: text.trim(),
        completed: false
    };

    todos.push(newTodo);

    res.status(201).json({
        success: true,
        message: "To-do berhasil ditambahkan",
        data: newTodo
    });
});

// DELETE: menghapus data berdasarkan ID
app.delete("/api/todos/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = todos.findIndex(todo => todo.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "To-do tidak ditemukan"
        });
    }

    todos.splice(index, 1);

    res.json({
        success: true,
        message: "To-do berhasil dihapus"
    });
});

// Menjalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});

