// Authentication state management
const AUTH_KEY = 'nexusgear.auth.v1';

function readUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeUser(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  document.dispatchEvent(new CustomEvent('auth:changed', { detail: user }));
}

function clearUser() {
  localStorage.removeItem(AUTH_KEY);
  document.dispatchEvent(new CustomEvent('auth:changed', { detail: null }));
}

export const auth = {
  // Get current user
  user() {
    return readUser();
  },

  // Check if logged in
  isLoggedIn() {
    return readUser() !== null;
  },

  // Register new user
  register(email, password, username) {
    // In a real app, this would call a backend API
    // For now, we'll do client-side validation and storage
    
    if (!email || !password || !username) {
      throw new Error('All fields are required');
    }
    
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
    
    if (!email.includes('@')) {
      throw new Error('Invalid email address');
    }

    // Check if user already exists (in localStorage)
    const users = JSON.parse(localStorage.getItem('nexusgear.users') || '[]');
    if (users.find((u) => u.email === email)) {
      throw new Error('Email already registered');
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password, // In real app: hash this!
      createdAt: new Date().toISOString(),
    };

    // Store user in users list
    users.push(newUser);
    localStorage.setItem('nexusgear.users', JSON.stringify(users));

    // Log in the user
    writeUser({
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
    });

    return readUser();
  },

  // Login user
  login(email, password) {
    if (!email || !password) {
      throw new Error('Email and password required');
    }

    // Find user in localStorage
    const users = JSON.parse(localStorage.getItem('nexusgear.users') || '[]');
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Log in user
    writeUser({
      id: user.id,
      username: user.username,
      email: user.email,
    });

    return readUser();
  },

  // Logout user
  logout() {
    clearUser();
  },

  // Subscribe to auth changes
  onAuthChange(fn) {
    document.addEventListener('auth:changed', (e) => fn(e.detail));
  },
};
