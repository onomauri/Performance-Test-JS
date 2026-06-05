import "@/style.css";
import { router } from "@/router/router";

// 1. Listen when the page first loads
window.addEventListener("load", router);

// 2. Listen every time the URL hash changes (SPA navigation without reloading)
window.addEventListener("hashchange", router);