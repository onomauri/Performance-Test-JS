// FIX: Added explicit .js extensions required by Vite to compile correctly
import { saveSession } from "@/utils.js";
import { navigateTo } from "@/router/router.js";
import { http } from "@/api/http.js";

/**
 * Initializes and binds event listeners to the login form.
 * Safe for dynamic SPA lifecycles.
 */
export const loginController = () => {
  const form = document.querySelector("#loginForm");

  // FIX: Guard clause to prevent runtime crashes if the form is not currently rendered in the DOM
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = form.email.value.trim();
    const password = form.password.value.trim();

    try {
      // Fetch user filtering by query parameters (json-server compatible syntax)
      const users = await http.get(
        `/users?email=${email}&password=${password}`
      );

      // Validate if any matching user record was found
      if (!users || !users.length) {
        alert("Invalid credentials. Please try again.");
        return;
      }

      // Persist the session details into storage
      saveSession({
        id: users[0].id,
        name: users[0].name,
        role: users[0].role,
      });

      // Redirect user to the application dashboard
      navigateTo("/home");
    } catch (error) {
      console.error("Login connection error:", error);
      alert("Error connecting to the authentication server.");
    }
  });
};