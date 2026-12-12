const stripTrailingSlash = (url) => url.replace(/\/+$/, "");

// Read URLs from Vite environment variables, falling back to local dev servers
export const API_URL = stripTrailingSlash(
  import.meta.env.VITE_API_URL || "http://localhost:3002"
);

export const DASHBOARD_URL = stripTrailingSlash(
  import.meta.env.VITE_DASHBOARD_URL || "http://localhost:5174"
);
