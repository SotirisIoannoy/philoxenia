const AUTH_KEY = "philoxenia-lite-auth";

export function login(email, password) {
  const validEmail = "admin@philoxenia.gr";
  const validPassword = "admin123";

  if (email === validEmail && password === validPassword) {
    localStorage.setItem(AUTH_KEY, "true");
    return { ok: true };
  }

  return { ok: false, message: "Invalid credentials" };
}

export function logout() {
  localStorage.removeItem(AUTH_KEY);
}

export function isAuthenticated() {
  return localStorage.getItem(AUTH_KEY) === "true";
}
