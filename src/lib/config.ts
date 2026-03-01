export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8090';

export const WS_BASE_URL =
  import.meta.env.VITE_WS_BASE_URL || 'ws://localhost:8090';
  
export const LIVE_VIEW_URL = import.meta.env.VITE_LIVE_VIEW_URL || 'http://localhost:7900/?autoconnect=1&resize=scale&password=secret';
