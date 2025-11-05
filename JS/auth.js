(function() {
  'use strict';

  // Tab switching
  const tabBtns = document.querySelectorAll('.tab-btn');
  const authForms = document.querySelectorAll('.auth-form');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      authForms.forEach(form => form.classList.remove('active'));
      document.getElementById(`${tab}-form`).classList.add('active');
    });
  });

  // Login form
  const loginForm = document.getElementById('login-form');
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;

    // Validate credentials
    const users = JSON.parse(localStorage.getItem('judiciary_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      showError('Invalid email or password. Try demo@judiciary.in / demo123');
      return;
    }

    // Set current user session
    const session = {
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      loginTime: new Date().toISOString(),
      rememberMe: rememberMe
    };

    if (rememberMe) {
      localStorage.setItem('judiciary_session', JSON.stringify(session));
    } else {
      sessionStorage.setItem('judiciary_session', JSON.stringify(session));
    }

    // Redirect to main app
    window.location.href = 'index.html';
  });

  // Register form
  const registerForm = document.getElementById('register-form');
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;
    const role = document.getElementById('register-role').value;

    // Validate
    if (password.length < 6) {
      showError('Password must be at least 6 characters');
      return;
    }

    // Check if email already exists
    const users = JSON.parse(localStorage.getItem('judiciary_users') || '[]');
    if (users.find(u => u.email === email)) {
      showError('Email already registered. Please login.');
      return;
    }

    // Create new user
    const newUser = {
      id: generateUserId(),
      name: name,
      email: email,
      password: password, // In production, this should be hashed
      role: role,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('judiciary_users', JSON.stringify(users));

    // Auto login
    const session = {
      userId: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
      loginTime: new Date().toISOString(),
      rememberMe: true
    };

    localStorage.setItem('judiciary_session', JSON.stringify(session));

    // Redirect to main app
    window.location.href = 'index.html';
  });

  function showError(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';

    setTimeout(() => {
      errorDiv.style.display = 'none';
    }, 5000);
  }

  function generateUserId() {
    return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  // Initialize demo account
  function initializeDemoAccount() {
    const users = JSON.parse(localStorage.getItem('judiciary_users') || '[]');
    
    if (!users.find(u => u.email === 'demo@judiciary.in')) {
      users.push({
        id: 'user_demo',
        name: 'Demo User',
        email: 'demo@judiciary.in',
        password: 'demo123',
        role: 'lawyer',
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('judiciary_users', JSON.stringify(users));
    }
  }

  initializeDemoAccount();
})();
