"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AccountPage() {
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [playerId, setPlayerId] = useState<number | null>(null);
  const [createdAt, setCreatedAt] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [newNickname, setNewNickname] = useState("");
  const [savingNickname, setSavingNickname] = useState(false);
  const [level, setLevel] = useState(1);
  const [balance, setBalance] = useState(5000);
  const [playtimeMinutes, setPlaytimeMinutes] = useState(0);
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    async function loadAccount() {
      const { data: { session }, error: userError } =
        await supabase.auth.getSession();
      const user = session?.user;

      if (userError || !user) {
        window.location.href = "/login";
        return;
      }

      setEmail(user.email || "");

      const { data, error } = await supabase
        .from("profiles")
        .select("nickname, player_id, created_at, avatar_url")
        .eq("id", user.id)
        .single();

      if (error) {
        setMessage("Ошибка: " + error.message);
      } else {
        setNickname(data.nickname || "Игрок");
      setNewNickname(data.nickname || "Игрок");
        setPlayerId(data.player_id);
        setCreatedAt(data.created_at);
        setAvatarUrl(data.avatar_url || "");
      }

      setLoading(false);



      const [statsResult, historyResult] = await Promise.all([
  supabase
    .from("player_stats")
    .select("level, balance, playtime_minutes")
    .eq("player_id", user.id)
    .maybeSingle(),

  supabase
    .from("player_transactions")
    .select("id, amount, transaction_type, description, created_at")
    .eq("player_id", user.id)
    .order("created_at", { ascending: false })
    .limit(10)
]);

const stats = statsResult.data;
const history = historyResult.data;

if (stats) {
  setLevel(stats.level);
  setBalance(stats.balance);
  setPlaytimeMinutes(stats.playtime_minutes ?? 0);
}

setTransactions(history || []);
    }

    loadAccount();
  }, []);

  
  async function saveNickname() {
    const value = newNickname.trim();

    if (value.length < 3 || value.length > 20) {
      setMessage("Никнейм должен содержать от 3 до 20 символов.");
      return;
    }

    setSavingNickname(true);
    setMessage("");

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      setMessage("Сначала войди в аккаунт.");
      setSavingNickname(false);
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .update({ nickname: value })
      .eq("id", user.id);

    if (error) {
      setMessage("Ошибка: " + error.message);
    } else {
      setNickname(value);
      setMessage("Никнейм успешно изменён!");
    }

    setSavingNickname(false);
  }

  async function uploadAvatar(file: File | undefined) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Выбери изображение.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Размер фотографии не должен превышать 5 МБ.");
      return;
    }

    setUploading(true);
    setMessage("");

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      setMessage("Сначала войди в аккаунт.");
      setUploading(false);
      return;
    }

    const filePath = `${user.id}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, file);

    if (uploadError) {
      setMessage("Ошибка загрузки: " + uploadError.message);
      setUploading(false);
      return;
    }

    const { data: publicData } = supabase.storage
      .from("avatars")
      .getPublicUrl(filePath);

    const newAvatarUrl = publicData.publicUrl;

    const { error: updateError } = await supabase
      .from("profiles")
      .update({ avatar_url: newAvatarUrl })
      .eq("id", user.id);

    if (updateError) {
      setMessage("Фото загружено, но профиль не обновлён: " + updateError.message);
    } else {
      setAvatarUrl(newAvatarUrl);
      setMessage("Аватар успешно обновлён!");
    }

    setUploading(false);
  }

  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#090909] text-white flex items-center justify-center">
        Загрузка аккаунта...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090909] text-white p-6">
      <div className="max-w-5xl mx-auto mb-6">
        <a href="/" className="inline-flex items-center gap-2 rounded-lg border border-red-700/50 px-4 py-2 text-sm font-bold text-red-400 hover:bg-red-900/20">
          ← НА ГЛАВНУЮ
        </a>
      </div>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">
          <span className="text-white">A</span><span className="text-red-600">VERO</span>
        </h1>

        <section className="rounded-2xl border border-red-900/50 bg-[#151515] p-6">
          <p className="text-gray-400 mb-4">ЛИЧНЫЙ КАБИНЕТ</p>

          <div className="flex flex-col items-center mb-6">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="Аватар игрока"
                className="w-32 h-32 rounded-full object-cover border-4 border-red-600 mb-4"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-[#252525] border-4 border-red-600 flex items-center justify-center text-4xl mb-4">
                {nickname.charAt(0).toUpperCase()}
              </div>
            )}

            <label className="cursor-pointer rounded-lg bg-red-700 px-5 py-3 font-bold hover:bg-red-600">
              {uploading ? "ЗАГРУЗКА..." : "ЗАГРУЗИТЬ АВАТАР"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={uploading}
                onChange={(e) => uploadAvatar(e.target.files?.[0])}
              />
            </label>
          </div>

          <h2 className="text-2xl font-bold mb-3">{nickname}</h2>
          <div className="grid grid-cols-2 gap-3 my-5">
            <div className="rounded-xl bg-[#252525] p-4">
              <p className="text-gray-400 text-sm">УРОВЕНЬ</p>
              <p className="text-2xl font-bold">{level}</p>
            </div>
            <div className="rounded-xl bg-[#252525] p-4">
              <p className="text-gray-400 text-sm">БАЛАНС</p>
              <p className="text-2xl font-bold">{balance.toLocaleString("ru-RU")} $</p>
            </div>
          </div>
          <div className="rounded-xl bg-[#252525] p-4 my-5">
            <p className="text-gray-400 text-sm">ВРЕМЯ В ИГРЕ</p>
            <p className="text-2xl font-bold">{Math.floor(playtimeMinutes / 60)} ч. {playtimeMinutes % 60} мин.</p>
          </div>

          <div className="rounded-xl bg-[#252525] p-4 my-5">
            <h3 className="text-lg font-bold mb-3">ИСТОРИЯ ОПЕРАЦИЙ</h3>
            {transactions.length === 0 ? (
              <p className="text-gray-400 text-sm">Операций пока нет</p>
            ) : transactions.map((item) => (
              <div key={item.id} className="border-b border-gray-700 py-3">
                <p className="font-semibold">{item.description}</p>
                <p className="text-sm text-gray-400">{new Date(item.created_at).toLocaleString("ru-RU")}</p>
                <p className="font-bold">{item.amount > 0 ? "+" : ""}{item.amount.toLocaleString("ru-RU")} $</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 mb-5">
            <input
              value={newNickname}
              onChange={(e) => setNewNickname(e.target.value)}
              maxLength={20}
              placeholder="Новый никнейм"
              className="rounded-lg bg-[#252525] border border-gray-700 p-3 text-white"
            />
            <button
              onClick={saveNickname}
              disabled={savingNickname}
              className="rounded-lg bg-red-700 px-5 py-3 font-bold"
            >
              {savingNickname ? "СОХРАНЕНИЕ..." : "СОХРАНИТЬ НИКНЕЙМ"}
            </button>
          </div>

          <p className="text-gray-400 mb-3">
            Игровой ID: {playerId ?? "Не назначен"}
          </p>

          <p className="text-gray-400 mb-3">Email: {email}</p>

          <p className="text-gray-400 mb-3">Статус: Игрок</p>

          <p className="text-gray-400 mb-6">
            Дата регистрации:{" "}
            {createdAt
              ? new Date(createdAt).toLocaleDateString("ru-RU")
              : "—"}
          </p>

          {message && (
            <p className="text-center text-sm text-gray-300 mb-4">
              {message}
            </p>
          )}

          <button
            onClick={logout}
            className="mt-2 rounded-lg bg-red-700 px-6 py-3 font-bold hover:bg-red-600"
          >
            ВЫЙТИ ИЗ АККАУНТА
          </button>
        </section>
      </div>
    </main>
  );
}
