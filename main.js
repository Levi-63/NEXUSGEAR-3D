// Boot script — wires router to views and refreshes cart badge
import { onRoute, parseHash, navigate } from './router.js';
import { renderHome, renderShop, renderProduct, renderCart, renderOrder, renderLogin, renderRegister } from './view.js';
import { cart } from './cart.js';
import { auth } from './auth.js';

// Check authentication status and render user menu
function updateUserMenu() {
  const user = auth.user();
  const cartBtn = document.getElementById('cart-btn');
  
  if (user) {
    // Show user menu with logout
    const navLinks = document.querySelector('.nav-links');
    let userMenu = document.getElementById('user-menu');
    
    if (!userMenu) {
      userMenu = document.createElement('div');
      userMenu.id = 'user-menu';
      userMenu.className = 'user-menu';
      userMenu.innerHTML = `
        <div class="user-info">
          <div class="username">${user.username}</div>
          <div class="useremail">${user.email}</div>
        </div>
        <button class="logout-btn" id="logout-btn">Logout</button>
      `;
      navLinks.parentElement.insertBefore(userMenu, cartBtn);
      
      document.getElementById('logout-btn').addEventListener('click', () => {
        auth.logout();
        navigate('/login');
      });
    }
  } else {
    // Remove user menu if exists
    const userMenu = document.getElementById('user-menu');
    if (userMenu) userMenu.remove();
  }
}

function refreshCartBadge() {
  const badge = document.getElementById('cart-badge');
  const c = cart.count();
  badge.textContent = c;
  badge.style.display = c > 0 ? 'inline-flex' : 'none';
}

function updateNav(path) {
  document.querySelectorAll('.nav-links a').forEach((a) => a.classList.remove('active'));
  if (path === '/' || path === '') document.querySelector('[data-nav=home]')?.classList.add('active');
  if (path.startsWith('/shop')) document.querySelector('[data-nav=shop]')?.classList.add('active');
}

// List of public routes that don't require login
const publicRoutes = ['/login', '/register'];

onRoute(({ path, params }) => {
  const user = auth.user();
  
  // Redirect to login if accessing protected route without auth
  if (!publicRoutes.includes(path) && !user) {
    navigate('/login');
    return;
  }
  
  // Redirect to home if accessing login/register while logged in
  if ((path === '/login' || path === '/register') && user) {
    navigate('/');
    return;
  }

  window.scrollTo({ top: 0 });
  updateNav(path);

  if (path === '/' || path === '') return renderHome();
  if (path === '/shop') return renderShop(params);
  if (path === '/login') return renderLogin();
  if (path === '/register') return renderRegister();

  const prodMatch = path.match(/^\/product\/(.+)$/);
  if (prodMatch) return renderProduct(prodMatch[1]);

  const orderMatch = path.match(/^\/order\/(.+)$/);
  if (orderMatch) return renderOrder(orderMatch[1]);

  if (path === '/cart') return renderCart();

  // 404 fallback
  document.getElementById('view').innerHTML = `
    <div class="empty-state"><h3>PAGE NOT FOUND</h3><a href="#/" class="btn btn-primary">Go home</a></div>
  `;
});

document.addEventListener('cart:updated', refreshCartBadge);
auth.onAuthChange(() => {
  updateUserMenu();
  // Refresh the current view when auth changes
  const route = parseHash();
  if (route.path === '/' || route.path === '') renderHome();
});

// Initialize
updateUserMenu();
refreshCartBadge();

// If not logged in, redirect to login
if (!auth.user() && !publicRoutes.includes(parseHash().path)) {
  navigate('/login');
}
