import Cookies from "js-cookie";

const TOKEN_KEY = "auth_token";
const ROLE_KEY = "user_role";
const USERNAME_KEY = "user_name";

export const setToken = (token: string, role?: string, username?: string) => {
  const options = {
    expires: 1,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
  };
  Cookies.set(TOKEN_KEY, token, options);
  if (role) {
    Cookies.set(ROLE_KEY, role, options);
  }
  if (username) {
    Cookies.set(USERNAME_KEY, username, options);
  }
};

export const getToken = () => {
  return Cookies.get(TOKEN_KEY);
};

export const getRole = () => {
  return Cookies.get(ROLE_KEY);
};

export const getUsername = () => {
  return Cookies.get(USERNAME_KEY);
};

export const removeToken = () => {
  Cookies.remove(TOKEN_KEY);
  Cookies.remove(ROLE_KEY);
  Cookies.remove(USERNAME_KEY);
};

export const isAuthenticated = () => {
  return !!getToken();
};
