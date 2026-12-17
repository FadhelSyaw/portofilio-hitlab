const API_URL = "http://localhost:3000/api/todos";

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const message = document.getElementById("message");

// READ: mengambil data dari backend
async function ambilTodos() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Status respons: " + response.status);
        }

        const hasil = await response.json();

        tampilkan(hasil.data);

        message.textContent = "";

    } catch (error) {
        console.log("Detail error:", error.message);

        todoList.textContent = "";
        message.textContent = "Maaf, data gagal dimuat";
    }
}

// Menampilkan data ke halaman
function tampilkan(todos) {
    // Kosongkan daftar sebelum render ulang
    todoList.textContent = "";

    todos.forEach(todo => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = todo.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Hapus";
        deleteButton.className = "delete-btn";

        // Memanggil fungsi hapus berdasarkan ID
        deleteButton.addEventListener("click", () => {
            hapusTodo(todo.id);
        });

        li.appendChild(span);
        li.appendChild(deleteButton);

        todoList.appendChild(li);
    });
}

// CREATE: menambahkan data ke backend
async function tambahTodo(text) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ text })
        });

        const hasil = await response.json();

        if (!response.ok) {
            throw new Error(hasil.message || "Gagal menambahkan data");
        }

        todoInput.value = "";
        message.textContent = "";

        // Sinkronisasi tampilan dengan server
        await ambilTodos();

    } catch (error) {
        message.textContent = error.message;
    }
}

// DELETE: menghapus data dari backend
async function hapusTodo(id) {
    try {
        const response = await fetch(API_URL + "/" + id, {
            method: "DELETE"
        });

        const hasil = await response.json();

        if (!response.ok) {
            throw new Error(hasil.message || "Gagal menghapus data");
        }

        message.textContent = "";

        // Sinkronisasi tampilan dengan server
        await ambilTodos();

    } catch (error) {
        message.textContent = error.message;
    }
}

// Event ketika form dikirim
todoForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = todoInput.value.trim();

    if (text === "") {
        message.textContent = "Tugas tidak boleh kosong!";
        return;
    }

    tambahTodo(text);
});

// READ otomatis ketika halaman dibuka
ambilTodos();