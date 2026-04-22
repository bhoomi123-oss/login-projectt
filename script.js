document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("user").value.trim();
    const password = document.getElementById("pass").value.trim();
    const message = document.getElementById("msg");

    // Different logic: using array of users
    const users = [
        { user: "admin", pass: "1234" },
        { user: "user1", pass: "1111" }
    ];

    let valid = users.some(u => u.user === username && u.pass === password);

    if (valid) {
        message.style.color = "green";
        message.innerText = "Welcome! Redirecting...";
        
        setTimeout(() => {
            window.location.href = "home.html";
        }, 1000);

    } else {
        message.style.color = "red";
        message.innerText = "Wrong Username or Password!";
    }
});