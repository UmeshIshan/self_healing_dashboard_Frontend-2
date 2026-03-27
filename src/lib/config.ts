// Base URL for all REST API calls
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8090';

// Base URL for live log streaming
export const WS_BASE_URL =
  import.meta.env.VITE_WS_BASE_URL || 'ws://localhost:8090';
