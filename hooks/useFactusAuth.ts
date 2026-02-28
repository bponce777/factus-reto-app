"use client";

import { useState } from "react";

interface AuthState {
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

/**
 * Hook for interacting with /api/factus/auth.
 * The actual tokens are stored in HTTP-only cookies server-side;
 * the hook only tracks UI state.
 */
export function useFactusAuth() {
  const [state, setState] = useState<AuthState>({
    loading: false,
    error: null,
    isAuthenticated: false,
  });

  async function signIn(username: string, password: string) {
    setState({ loading: true, error: null, isAuthenticated: false });

    const res = await fetch("/api/factus/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "login", username, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setState({
        loading: false,
        error: data.message ?? "Error al autenticarse",
        isAuthenticated: false,
      });
      return false;
    }

    setState({ loading: false, error: null, isAuthenticated: true });
    return true;
  }

  async function refresh() {
    const res = await fetch("/api/factus/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "refresh" }),
    });

    return res.ok;
  }

  async function signOut() {
    await fetch("/api/factus/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    setState({ loading: false, error: null, isAuthenticated: false });
  }

  return { ...state, signIn, refresh, signOut };
}
