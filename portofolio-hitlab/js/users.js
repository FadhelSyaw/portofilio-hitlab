const usersContainer = document.getElementById("users-container");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");

async function getUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Gagal mengambil data");
        }

        const users = await response.json();

        loading.style.display = "none";

        users.forEach(function(user) {
            const card = document.createElement("div");
            card.classList.add("user-card");

            const name = document.createElement("h3");
            name.textContent = user.name;

            const email = document.createElement("p");
            email.textContent = "Email: " + user.email;

            const company = document.createElement("p");
            company.textContent = "Perusahaan: " + user.company.name;

            const city = document.createElement("p");
            city.textContent = "Kota: " + user.address.city;

            card.appendChild(name);
            card.appendChild(email);
            card.appendChild(company);
            card.appendChild(city);

            usersContainer.appendChild(card);
        });

    } catch (error) {
        loading.style.display = "none";
        errorMessage.textContent = "Maaf, data gagal dimuat";
    }
}

getUsers();

