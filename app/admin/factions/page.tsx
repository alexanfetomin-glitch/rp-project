"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Faction = {
  id: number;
  name: string;
  title: string;
  faction_type: string;
};

type Member = {
  id: number;
  faction_id: number;
  user_id: string;
  faction_rank: number;
  position: string;
};

export default function AdminFactionsPage() {
  const [loading, setLoading] = useState(true);
  const [factions, setFactions] = useState<Faction[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [factionId, setFactionId] = useState("");
  const [userId, setUserId] = useState("");
  const [rank, setRank] = useState("1");
  const [position, setPosition] = useState("Участник");
  const [message, setMessage] = useState("");

  async function loadData() {
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      window.location.href = "/login";
      return;
    }

    const { data: admin } = await supabase
      .from("admin_roles")
      .select("role")
      .eq("user_id", user.id)
      .maybeSingle();

    if (admin?.role !== "admin") {
      window.location.href = "/";
      return;
    }

    const { data: factionData, error: factionError } = await supabase
      .from("factions")
      .select("id,name,title,faction_type")
      .order("id");

    const { data: memberData, error: memberError } = await supabase
      .from("faction_members")
      .select("id,faction_id,user_id,faction_rank,position")
      .order("id");

    if (factionError || memberError) {
      setMessage(factionError?.message || memberError?.message || "Ошибка загрузки");
    } else {
      setFactions(factionData || []);
      setMembers(memberData || []);
      if (factionData?.length) setFactionId(String(factionData[0].id));
    }

    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function assignMember(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");

    const { data, error } = await supabase.rpc("admin_set_faction_member", {
      p_user_id: userId.trim(),
      p_faction_id: Number(factionId),
      p_rank: Number(rank),
      p_position: position
    });

    if (error) {
      setMessage("Ошибка: " + error.message);
      return;
    }

    setMessage("Участник успешно назначен. ID записи: " + data);
    setUserId("");
    await loadData();
  }


  async function updateMember(m: Member) {
    const value = window.prompt("Новый ранг (1–10):", String(m.faction_rank));
    if (value === null) return;

    const newRank = Number(value);
    if (!Number.isInteger(newRank) || newRank < 1 || newRank > 10) {
      alert("Укажите ранг от 1 до 10");
      return;
    }

    const newPosition = window.prompt(
      "Новая должность: Участник, Заместитель или Лидер",
      m.position
    );
    if (newPosition === null) return;

    if (!["Участник", "Заместитель", "Лидер"].includes(newPosition)) {
      alert("Недопустимая должность");
      return;
    }

    const { error } = await supabase.rpc("admin_update_faction_member", {
      p_member_id: m.id,
      p_rank: newRank,
      p_position: newPosition
    });

    if (error) {
      alert("Ошибка: " + error.message);
      return;
    }

    setMessage("Данные участника обновлены");
    await loadData();
  }

  async function removeMember(m: Member) {
    if (!window.confirm("Исключить игрока из фракции?")) return;

    const { error } = await supabase.rpc("admin_remove_faction_member", {
      p_member_id: m.id
    });

    if (error) {
      alert("Ошибка: " + error.message);
      return;
    }

    setMessage("Игрок исключён из фракции");
    await loadData();
  }

  if (loading) {
    return <main className="min-h-screen bg-[#080808] p-10 text-white">Проверка доступа...</main>;
  }

  return (
    <main className="min-h-screen bg-[#080808] px-5 py-8 text-white">
      <div className="mx-auto max-w-5xl">
        <Link href="/admin" className="text-sm font-bold text-red-400">
          ← НАЗАД В АДМИН-ПАНЕЛЬ
        </Link>

        <h1 className="mt-8 text-4xl font-black">
          УПРАВЛЕНИЕ <span className="text-red-600">ФРАКЦИЯМИ</span>
        </h1>

        <p className="mt-3 text-gray-400">
          Назначение лидеров, заместителей и участников PHOENIX.
        </p>

        <form onSubmit={assignMember} className="mt-10 space-y-5 rounded-2xl border border-red-900/40 bg-white/[0.03] p-6">
          <h2 className="text-xl font-bold">Назначить игрока</h2>

          <label className="block text-sm text-gray-400">Фракция</label>
          <select value={factionId} onChange={e => setFactionId(e.target.value)} className="w-full rounded-lg border border-white/10 bg-[#181818] p-3">
            {factions.map(f => <option key={f.id} value={f.id}>{f.name} — {f.title}</option>)}
          </select>

          <label className="block text-sm text-gray-400">UUID аккаунта игрока</label>
          <input required value={userId} onChange={e => setUserId(e.target.value)} placeholder="UUID игрока из Supabase" className="w-full rounded-lg border border-white/10 bg-[#181818] p-3" />

          <label className="block text-sm text-gray-400">Ранг</label>
          <select value={rank} onChange={e => setRank(e.target.value)} className="w-full rounded-lg border border-white/10 bg-[#181818] p-3">
            {Array.from({ length: 10 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
          </select>

          <label className="block text-sm text-gray-400">Должность</label>
          <select value={position} onChange={e => setPosition(e.target.value)} className="w-full rounded-lg border border-white/10 bg-[#181818] p-3">
            <option>Участник</option>
            <option>Заместитель</option>
            <option>Лидер</option>
          </select>

          <button type="submit" className="w-full rounded-lg bg-red-700 p-4 font-bold hover:bg-red-600">
            НАЗНАЧИТЬ
          </button>

          {message && <p className="text-sm text-yellow-400">{message}</p>}
        </form>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">Состав фракций</h2>

          <div className="mt-5 space-y-4">
            {factions.map(f => {
              const list = members.filter(m => m.faction_id === f.id);

              return (
                <article key={f.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="text-xl font-black text-red-500">{f.name} — {f.title}</h3>
                  <p className="mt-2 text-sm text-gray-400">Участников: {list.length}</p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <p className="text-yellow-400">
              Лидер: {list.find(m => m.position === "Лидер")?.user_id || "Не назначен"}
            </p>
            <p className="text-gray-300">
              Заместитель: {list.find(m => m.position === "Заместитель")?.user_id || "Не назначен"}
            </p>
          </div>

                  {list.map(m => (
                    <div key={m.id} className="mt-3 border-t border-white/10 pt-3 text-sm">
  <div className="flex flex-wrap justify-between gap-2">
    <span>{m.user_id}</span>
    <span>Ранг {m.faction_rank} · {m.position}</span>
  </div>
  <div className="mt-3 flex flex-wrap gap-2">
    <button type="button" onClick={() => updateMember(m)} className="rounded-lg bg-yellow-600 px-4 py-2 font-bold text-white">
      ИЗМЕНИТЬ
    </button>
    <button type="button" onClick={() => removeMember(m)} className="rounded-lg bg-red-700 px-4 py-2 font-bold text-white">
      ИСКЛЮЧИТЬ
    </button>
  </div>
</div>
                  ))}
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
