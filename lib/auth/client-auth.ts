"use client";

import { MOCK_ADMIN_USERS, MOCK_AUTH_TOKEN } from "@/lib/auth/mock-auth";

const SESSION_KEY = "certvault:session";

type Session = {
  token: string;
  email: string;
  name: string;
};

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(SESSION_KEY);
  if (!value) return null;

  try {
    return JSON.parse(value) as Session;
  } catch {
    return null;
  }
}

export function login(email: string, password: string) {
  const matchedUser = MOCK_ADMIN_USERS.find(
    (user) => user.email === email.trim().toLowerCase() && user.password === password,
  );

  if (!matchedUser) return null;

  const session: Session = {
    token: MOCK_AUTH_TOKEN,
    email: matchedUser.email,
    name: matchedUser.name,
  };

  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function logout() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
}

export function isLoggedIn() {
  const session = getSession();
  return Boolean(session?.token === MOCK_AUTH_TOKEN);
}
