function register() {
    let user = {
        name: document.getElementById("name").value,
        username: document.getElementById("username").value,
        password: document.getElementById("password").value,
        role: document.getElementById("role").value
    };

    localStorage.setItem(user.username, JSON.stringify(user));
    alert("Registration Successful!");
    window.location.href = "login.html";
}
