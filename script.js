// ================= LOGIN SYSTEM =================
let users = [
    { username: "admin", password: "1234" }
];

function login() {
    let user = username.value;
    let pass = password.value;

    let valid = users.find(u => u.username === user && u.password === pass);

    if (valid) {
        localStorage.setItem("user", user);
        window.location.href = "dashboard.html";
    } else {
        error.innerText = "Invalid Login";
    }
}

function checkLogin() {
    if (!localStorage.getItem("user")) {
        window.location.href = "index.html";
    } else {
        welcome.innerText = "Welcome " + localStorage.getItem("user");
    }
}

function logout() {
    localStorage.removeItem("user");
    window.location.href = "index.html";
}

// ================= BOOK DATA =================
let books = JSON.parse(localStorage.getItem("books")) || [
    { name: "JavaScript", author: "John", available: true, dueDate: null, fine: 0 },
    { name: "Python", author: "Mark", available: false, dueDate: "2026-04-01", fine: 0 }
];

// INIT
if (document.getElementById("bookList")) {
    checkLogin();
    displayBooks(books);
    updateCounts();
}

// ================= ADD BOOK =================
function addBook() {
    let name = document.getElementById("bookName").value;
    let author = document.getElementById("authorName").value;

    if (!name || !author) {
        alert("Enter details!");
        return;
    }

    books.push({
        name,
        author,
        available: true,
        dueDate: null,
        fine: 0
    });

    save();
}

// ================= DISPLAY =================
function displayBooks(data) {
    let table = document.getElementById("bookList");
    table.innerHTML = "";

    data.forEach((book, i) => {

        let fine = calculateFine(book);

        table.innerHTML += `
        <tr>
            <td>${book.name}</td>
            <td>${book.author}</td>
            <td>${book.available ? "Available" : "Issued"}</td>
            <td>${book.dueDate || "-"}</td>
            <td>${fine}</td>
            <td>
                <button onclick="toggle(${i})">${book.available ? "Issue" : "Return"}</button>
                <button onclick="deleteBook(${i})">Delete</button>
            </td>
        </tr>`;
    });
}

// ================= ISSUE / RETURN =================
function toggle(index) {
    let book = books[index];

    if (book.available) {
        let today = new Date();
        let due = new Date();
        due.setDate(today.getDate() + 7); // 7 days

        book.available = false;
        book.dueDate = due.toISOString().split("T")[0];
    } else {
        book.available = true;
        book.dueDate = null;
        book.fine = 0;
    }

    save();
}

// ================= DELETE =================
function deleteBook(index) {
    books.splice(index, 1);
    save();
}

// ================= SEARCH =================
function searchBook() {
    let val = search.value.toLowerCase();

    let filtered = books.filter(b =>
        b.name.toLowerCase().includes(val)
    );

    displayBooks(filtered);
}

// ================= FINE =================
function calculateFine(book) {
    if (book.available || !book.dueDate) return 0;

    let today = new Date();
    let due = new Date(book.dueDate);

    let diff = Math.ceil((today - due) / (1000 * 60 * 60 * 24));

    return diff > 0 ? diff * 10 : 0;
}

// ================= COUNTS =================
function updateCounts() {
    let issued = books.filter(b => !b.available).length;
    let available = books.filter(b => b.available).length;

    issuedCount.innerText = issued;
    availableCount.innerText = available;
}

// ================= SAVE =================
function save() {
    localStorage.setItem("books", JSON.stringify(books));
    displayBooks(books);
    updateCounts();
}