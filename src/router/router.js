import loginView from "@/views/loginView.js";
import homeView from "@/views/homeView.js";
import { isAuthenticated } from "@/utils.js";

const routes = {
  "/": loginView,
  "/home": homeView,
};

/**
 * Navigates to a specific path using the History API without reloading the page.
 * @param {string} path - The target URL path.
 */
export const navigateTo = (path) => {
  history.pushState({}, "", path);
  router();
};

/**
 * Controls the client-side routing logic and protects routes based on authentication state.
 */
export const router = () => {
  const app = document.querySelector("#app");
  if (!app) return;

  let path = window.location.pathname;

  // Guard: If not authenticated and trying to access home, redirect to login
  if (path === "/home" && !isAuthenticated()) {
    path = "/";
    history.replaceState({}, "", "/");
  }
  
  // Guard: If authenticated and trying to access login, redirect to home
  if (path === "/" && isAuthenticated()) {
    path = "/home";
    history.replaceState({}, "", "/home"); // FIX: Keeps the browser URL synchronized with the view
  }

  // Get the corresponding view function or fallback to login
  const view = routes[path] || loginView;

  // Render the view template into the main container
  app.innerHTML = view();
};

// Listen to browser forward/back buttons navigation
window.addEventListener("popstate", router);