"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function PhoenixCharactersPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("Мужской");
  const [age, setAge] = useState("25");
  const [nationality, setNationality] = useState("Американец");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser();

      if (authError || !user) {
        window.location.href = "/login";
        return;
      }

      const { error } = await supabase
        .from("phoenix_characters")
        .insert({
          user_id: user.id,
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          gender,
          age: Number(age),
          nationality
        });

      if (error) throw error;

      setMessage("Персонаж успешно сохранён!");
      setFirstName("");
      setLastName("");
    } catch (error: any) {
      setMessage("Ошибка сохранения: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080808] px-5 py-8 text-white">
      <div className="mx-auto max-w-2xl">
        <Link href="/servers/phoenix" className="text-sm font-bold text-red-400">
          ← НАЗАД К PHOENIX
        </Link>

        <div className="mt-10 text-center">
          <p className="text-xs font-bold tracking-[0.4em] text-red-500">
            PHOENIX ROLEPLAY
          </p>
          <h1 className="mt-4 text-4xl font-black">СОЗДАНИЕ ПЕРСОНАЖА</h1>
          <p className="mt-3 text-sm text-gray-400">
            Создай своего героя и начни собственную историю.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-6 rounded-2xl border border-red-900/40 bg-white/[0.03] p-6">
          <div>
            <label className="mb-2 block text-sm text-gray-400">Имя</label>
            <input
              required
              minLength={2}
              maxLength={20}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Например, Michael"
              className="w-full rounded-lg border border-white/10 bg-black p-4 outline-none focus:border-red-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-400">Фамилия</label>
            <input
              required
              minLength={2}
              maxLength={20}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Например, Johnson"
              className="w-full rounded-lg border border-white/10 bg-black p-4 outline-none focus:border-red-600"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-gray-400">Пол</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-black p-4"
              >
                <option>Мужской</option>
                <option>Женский</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-400">Возраст</label>
              <input
                type="number"
                min="18"
                max="80"
                required
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-black p-4"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-400">Национальность</label>
            <select
              value={nationality}
              onChange={(e) => setNationality(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-black p-4"
            >
              <option>Американец</option>
              <option>Европеец</option>
              <option>Азиат</option>
              <option>Другая</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-red-700 p-4 font-black tracking-wider hover:bg-red-600"
          >
            {loading ? "СОХРАНЕНИЕ..." : "СОЗДАТЬ ПЕРСОНАЖА"}
          </button>
          {message && <p className="text-center text-sm text-red-400">{message}</p>}
        </form>
      </div>
    </main>
  );
}
