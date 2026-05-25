/* ============================================================
   HealHope Foundation — Authentication (LocalStorage Demo)
   ============================================================ */

'use strict';

const AUTH_KEY = 'hh-auth';
const USERS_KEY = 'hh-users';

// Default demo accounts
const DEMO_USERS = [
  { id: 1, name: 'Admin User',    email: 'admin@healhope.org',   password: 'admin123',  role: 'admin',   avatar: 'AU' },
  { id: 2, name: 'Dr. Priya Singh',email: 'doctor@healhope.org', password: 'doctor123', role: 'doctor',  avatar: 'PS' },
  { id: 3, name: 'Rahul Kumar',   email: 'patient@healhope.org', password: 'patient123',role: 'patient', avatar: 'RK' },
  { id: 4, name: 'Sunita Sharma', email: 'donor@healhope.org',   password: 'donor123',  role: 'donor',   avatar: 'SS' }
];

const ROLE_DASHBOARDS = {
  admin:   '../dashboards/admin.html',
  doctor:  '../dashboards/doctor.html',
  patient: '../dashboards/patient.html',
  donor:   '../dashboards/donor.html'
};

function getUsers() {
  const stored = localStorage.getItem(USERS_KEY);
  if (!stored) {
    localStorage.setItem(USERS_KEY, JSON.stringify(DEMO_USERS));
    return DEMO_USERS;
  }
  return JSON.parse(stored);
}

function getAuth() {
  const stored = localStorage.getItem(AUTH_KEY);
  return stored ? JSON.parse(stored) : null;
}

function setAuth(user) {
  const { password, ...safe } = user;
  localStorage.setItem(AUTH_KEY, JSON.stringify({ ...safe, loginTime: new Date().toISOString() }));
}

function logout() {
  localStorage.removeItem(AUTH_KEY);
  window.location.href = determineLoginPath();
}

function determineLoginPath() {
  const depth = window.location.pathname.split('/').length - 1;
  return depth > 2 ? '../login.html' : 'login.html';
}

function requireAuth(allowedRoles) {
  const auth = getAuth();
  if (!auth) { window.location.href = determineLoginPath(); return null; }
  if (allowedRoles && !allowedRoles.includes(auth.role)) {
    window.location.href = ROLE_DASHBOARDS[auth.role] || determineLoginPath();
    return null;
  }
  return auth;
}

function handleLogin(e) {
  if (e && e.preventDefault) e.preventDefault();

  const email    = document.getElementById('loginEmail')?.value.trim();
  const password = document.getElementById('loginPassword')?.value;
  const role     = document.querySelector('.role-opt.active')?.dataset.role || '';
  const btn      = document.getElementById('loginBtn');

  if (!email || !password) { showToast('Please enter your email and password.', 'error'); return; }

  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...'; }

  setTimeout(() => {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      showToast('Invalid email or password. Try demo accounts below.', 'error');
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login'; }
      return;
    }

    if (role && user.role !== role) {
      showToast(`This account is registered as a ${user.role}. Please select the correct role.`, 'error');
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login'; }
      return;
    }

    setAuth(user);
    showToast(`Welcome back, ${user.name.split(' ')[0]}! Redirecting...`, 'success');

    setTimeout(() => {
      window.location.href = ROLE_DASHBOARDS[user.role] || 'index.html';
    }, 1000);
  }, 800);
}

function handleRegister(e) {
  if (e && e.preventDefault) e.preventDefault();

  const name     = document.getElementById('regName')?.value.trim();
  const email    = document.getElementById('regEmail')?.value.trim();
  const password = document.getElementById('regPassword')?.value;
  const confirm  = document.getElementById('regConfirm')?.value;
  const role     = document.querySelector('.role-opt.active')?.dataset.role || 'donor';
  const btn      = document.getElementById('registerBtn');

  if (!name || !email || !password || !confirm) {
    showToast('Please fill in all fields.', 'error'); return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Please enter a valid email address.', 'error'); return;
  }
  if (password.length < 6) {
    showToast('Password must be at least 6 characters.', 'error'); return;
  }
  if (password !== confirm) {
    showToast('Passwords do not match.', 'error'); return;
  }

  const users = getUsers();
  if (users.find(u => u.email === email)) {
    showToast('An account with this email already exists.', 'error'); return;
  }

  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating...'; }

  setTimeout(() => {
    const newUser = {
      id: Date.now(),
      name, email, password, role,
      avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2),
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    setAuth(newUser);
    showToast(`Account created! Welcome, ${name.split(' ')[0]}!`, 'success');

    setTimeout(() => {
      window.location.href = ROLE_DASHBOARDS[role] || 'index.html';
    }, 1000);
  }, 800);
}

function populateDashboardUser() {
  const auth = getAuth();
  if (!auth) return;

  document.querySelectorAll('[data-auth-name]').forEach(el => el.textContent = auth.name);
  document.querySelectorAll('[data-auth-email]').forEach(el => el.textContent = auth.email);
  document.querySelectorAll('[data-auth-role]').forEach(el => el.textContent = auth.role);
  document.querySelectorAll('[data-auth-avatar]').forEach(el => {
    if (el.tagName === 'IMG') el.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(auth.name)}&background=1565c0&color=fff&size=80`;
    else el.textContent = auth.avatar || auth.name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  if (loginForm) loginForm.addEventListener('submit', handleLogin);

  const regForm = document.getElementById('registerForm');
  if (regForm) regForm.addEventListener('submit', handleRegister);

  populateDashboardUser();

  document.querySelectorAll('[data-logout]').forEach(btn => {
    btn.addEventListener('click', logout);
  });
});

window.logout = logout;
window.requireAuth = requireAuth;
window.getAuth = getAuth;
