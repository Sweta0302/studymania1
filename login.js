document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
  
    // Simulate login logic
    if (email === 'user@example.com' && password === 'password') {
      alert('Login successful!');
      window.location.href = 'dashboard.html'; // Redirect to dashboard
    } else {
      alert('Invalid email or password.');
    }
  });