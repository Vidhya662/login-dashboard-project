document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!username || !password) {
        alert('Please fill in all fields.');
        return;
    }

    if (username === 'admin' && password === 'password') {
        localStorage.setItem('username', username);
        window.location.href = 'dashboard.html';
    } else {
        alert('Invalid username or password.');
    }
});