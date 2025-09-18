import { jwtDecode } from "jwt-decode";

type TokenPayload = {
  exp: number;
  email: string;
};

// Get token from localStorage
export const getToken = () => localStorage.getItem("token");

// Decode token and return expiration time in ms
export const getTokenExpiration = (): number | null => {
  const token = getToken();
  if (!token) return null;

  try {
    const decoded = jwtDecode<TokenPayload>(token);
    return decoded.exp * 1000; // convert to milliseconds
  } catch {
    return null;
  }
};

// Auto logout function
export const autoLogout = (onLogout: () => void) => {
  const expiration = getTokenExpiration();
  if (!expiration) return;

  const timeout = expiration - Date.now();
  if (timeout <= 0) {
    onLogout();
  } else {
    setTimeout(onLogout, timeout);
  }
};
