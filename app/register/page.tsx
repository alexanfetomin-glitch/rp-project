"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!email || !nickname || !password) {
      setMessage("Заполни все поля");
      return;
    }

    if (nickname.length < 3) {
      setMessage("Никнейм должен содержать минимум 3 символа");
      return;
    }

    if (password.length < 8) {
      setMessage("Пароль должен содержать минимум 8 символов");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { nickname },
      },
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Регистрация отправлена! Проверь почту для подтверждения Email.");
    }
  }

  return (
    <main className="min-h-screen bg-[#090909] text-white flex items-center justify-center p-5">
      <form
        onSubmit={handleRegister}
        className="w-full max-w-md rounded-2xl border border-red-900/50 bg-[#111] p-7 space-y-5"
      >
        <h1 className="text-3xl font-bold text-center">
          <span className="text-white">A</span><span className="text-red-600">VERO</span>
        </h1>

        <p className="text-center text-gray-400">
          Создание игрового аккаунта
        </p>

        <input
          className="w-full rounded-lg bg-[#202020] border border-gray-700 p-3"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full rounded-lg bg-[#202020] border border-gray-700 p-3"
          type="text"
          placeholder="Игровой никнейм"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
        />

        <input
          className="w-full rounded-lg bg-[#202020] border border-gray-700 p-3"
          type="password"
          placeholder="Пароль (минимум 8 символов)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-red-700 p-3 font-bold hover:bg-red-600 disabled:opacity-50"
        >
          {loading ? "Создание аккаунта..." : "ЗАРЕГИСТРИРОВАТЬСЯ"}
        </button>

        {message && (
          <p className="text-center text-sm text-gray-300">{message}</p>
        )}
      </form>
    </main>
  );
}
