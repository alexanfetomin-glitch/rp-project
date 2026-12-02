"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Player = {
  id: string;
  nickname: string;
  player_id: number | null;
  created_at: string;
  avatar_url: string | null;
};

export default function PlayersPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPlayers() {
      const { data: { user }, error: authError } =
        await supabase.auth.getUser();

      if (authError || !user) {
        window.location.href = "/login";
        return;
      }

      const { data: admin, error: adminError } = await supabase
        .from("admin_roles")
        .select("role")
        .eq("user_id", user.id)
        .maybeSingle();

      if (adminError || admin?.role !== "admin") {
        setError("Нет доступа к списку игроков.");
        setLoading(false);
        return;
      }

      const { data, error: playersError } = await supabase
        .from("profiles")
        .select("id, nickname, player_id, created_at, avatar_url")
        .order("created_at", { ascending: false });

      if (playersError) {
        setError(playersError.message);
      } else {
        setPlayers(data || []);
      }

      setLoading(false);
    }

    loadPlayers();
  }, []);

  return (
    <main className="min-h-screen bg-[#090909] text-white p-6">
      <div className="max-w-5xl mx-auto">
        <Link href="/admin" className="text-red-500">
          ← Назад в админ-панель
        </Link>

        <h1 className="text-3xl font-bold mt-6 mb-6">
          Управление игроками
        </h1>

        {loading ? (
          <p className="text-gray-400">Загрузка игроков...</p>
        ) : error ? (
          <p className="text-red-400">{error}</p>
        ) : (
          <>
            <p className="text-gray-400 mb-5">
              Всего игроков: {players.length}
            </p>

            <div className="space-y-3">
              {players.map((player) => (
                <div
                  key={player.id}
                  className="rounded-xl border border-red-900 bg-[#151515] p-4"
                >
                  <p className="text-xl font-bold">
                    {player.nickname}
                  </p>
                  <p className="text-gray-400 mt-2">
                    Игровой ID: {player.player_id ?? "—"}
                  </p>
                  <p className="text-gray-400">
                    Регистрация:{" "}
                    {new Date(player.created_at).toLocaleDateString("ru-RU")}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
