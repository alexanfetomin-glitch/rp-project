"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminPage() {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let finished = false;

    const timer = window.setTimeout(() => {
      if (!active || finished) return;
      finished = true;
      setError("Supabase не ответил за 12 секунд. Проверь соединение.");
      setLoading(false);
    }, 12000);

    async function checkAdmin() {
      try {
        const { data: { user }, error: userError } =
          await supabase.auth.getUser();

        if (finished || !active) return;

        if (userError || !user) {
          window.location.href = "/login";
          return;
        }

        const { data: admin, error: adminError } = await supabase
          .from("admin_roles")
          .select("role")
          .eq("user_id", user.id)
          .maybeSingle();

        if (finished || !active) return;

        if (adminError) {
          setError("Ошибка проверки роли: " + adminError.message);
          return;
        }

        if (admin?.role !== "admin") {
          window.location.href = "/";
          return;
        }

        setEmail(user.email || "");
      } catch (err) {
        if (active && !finished) {
          setError(
            err instanceof Error ? err.message : "Неизвестная ошибка"
          );
        }
      } finally {
        if (active && !finished) {
          finished = true;
          window.clearTimeout(timer);
          setLoading(false);
        }
      }
    }

    checkAdmin();

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#090909] text-white flex items-center justify-center">
        Проверка прав администратора...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090909] text-white p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">
          <span className="text-white">A</span><span className="text-red-600">VERO</span>
        </h1>

        <section className="border border-red-900 rounded-2xl bg-[#151515] p-6">
          <p className="text-red-500 font-bold mb-2">ADMIN PANEL</p>
          <h2 className="text-2xl font-bold mb-4">Панель управления</h2>

          {error ? (
            <p className="text-red-400">{error}</p>
          ) : (
            <>
              <p className="text-gray-400">Администратор: {email}</p>
              <p className="text-green-500 mt-4">
                Права администратора подтверждены.
              </p>
            </>
          )}
        
        <a href="/admin/factions"
          className="mt-5 inline-block rounded-lg bg-red-700 px-6 py-3 font-bold text-white hover:bg-red-600">
          УПРАВЛЕНИЕ ФРАКЦИЯМИ
        </a>
</section>
      </div>
    </main>
  );
}
