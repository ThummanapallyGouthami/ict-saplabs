function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let user = JSON.parse(localStorage.getItem(username));

    if (user && user.password === password) {
        alert("Login Successful!");
        window.location.href = "task4.html";
    } else {
        alert("Invalid credentials");
    }
}
