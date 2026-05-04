document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Get values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // Create object
    let user = {
        name: name,
        email: email,
        password: password
    };

    // Get existing data
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Push into array
    users.push(user);

    // Save to localStorage
    localStorage.setItem("users", JSON.stringify(users));

    // AJAX POST (simulation)
    let xhr = new XMLHttpRequest();
    xhr.open("POST", "https://jsonplaceholder.typicode.com/posts", true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function() {
        if (xhr.status === 201) {
            alert("Registration Successful!");
            window.location.href = "display.html";
        }
    };

    xhr.send(JSON.stringify(user));
});