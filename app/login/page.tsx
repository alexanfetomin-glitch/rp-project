"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
    } else {
      window.location.href = "/account";
    }
  }

  return (
    <main className="min-h-screen bg-[#090909] text-white flex items-center justify-center p-5">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-2xl border border-red-900/50 bg-[#111] p-7 space-y-5"
      >
        <h1 className="text-3xl font-bold text-center">
          <span className="text-white">A</span><span className="text-red-600">VERO</span>
        </h1>

        <p className="text-center text-gray-400">Вход в игровой аккаунт</p>

        <input
          required
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg bg-[#202020] border border-gray-700 p-3"
        />

        <input
          required
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg bg-[#202020] border border-gray-700 p-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-red-700 p-3 font-bold disabled:opacity-50"
        >
          {loading ? "Входим..." : "ВОЙТИ"}
        </button>

        {message && (
          <p className="text-center text-sm text-gray-300">{message}</p>
        )}

        <p className="text-center text-sm text-gray-400">
          Нет аккаунта? <a href="/register" className="text-red-500">Регистрация</a>
        </p>
      </form>
    </main>
  );
}
