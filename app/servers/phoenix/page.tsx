import Link from "next/link";
export default function PhoenixPage() {
  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <a href="/" className="text-2xl font-black tracking-widest">
          <span className="text-white">A</span><span className="text-red-600">VERO</span>
        </a>
        <a href="/" className="text-sm text-red-400 hover:text-white">
          ← НА ГЛАВНУЮ
        </a>
      </header>

      <section className="relative overflow-hidden px-6 py-28 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#65101055,_transparent_70%)]" />
        <div className="relative">
          <p className="mb-4 text-xs font-bold tracking-[0.5em] text-red-500">
            AVERO RP PRESENTS
          </p>
          <h1 className="text-6xl font-black tracking-[0.15em] sm:text-8xl">
            PHOENIX
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-gray-400">
            Новый город. Новые возможности. Твоя история начинается здесь.
          </p>
          <div className="mt-8 inline-flex rounded-full border border-yellow-600/40 bg-yellow-600/10 px-5 py-2 text-sm text-yellow-400">
            ● СКОРО ОТКРЫТИЕ
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-5 px-6 pb-20 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-7 text-center">
          <p className="text-sm text-gray-500">СТАТУС</p>
          <h2 className="mt-3 text-xl font-bold text-yellow-400">Подготовка</h2>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-7 text-center">
          <p className="text-sm text-gray-500">ИГРОКИ ОНЛАЙН</p>
          <h2 className="mt-3 text-xl font-bold">Пока недоступно</h2>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-7 text-center">
          <p className="text-sm text-gray-500">ТИП СЕРВЕРА</p>
          <h2 className="mt-3 text-xl font-bold">MEDIUM RP</h2>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <h2 className="text-3xl font-black">
          О СЕРВЕРЕ <span className="text-red-600">PHOENIX</span>
        </h2>
        <p className="mt-5 max-w-3xl leading-8 text-gray-400">
          PHOENIX — мир реалистичного RolePlay, где каждый игрок
          создаёт собственного персонажа, выбирает профессию,
          строит карьеру и пишет собственную историю.
        </p>
        <div className="mt-10 rounded-xl border border-red-900/40 bg-red-950/10 p-8">
          <h3 className="text-xl font-bold">ТВОЯ ИСТОРИЯ НАЧИНАЕТСЯ ЗДЕСЬ</h3>
          <p className="mt-3 text-sm text-gray-400">
            Игровой сервер находится в разработке. Следи за новостями открытия.
          </p>
          <Link href="/servers/phoenix/factions" className="mt-7 mr-3 inline-block rounded-lg border border-red-600 px-7 py-3 font-bold text-red-400 hover:bg-red-600 hover:text-white">ФРАКЦИИ</Link>
          <a href="/account" className="mt-7 inline-block rounded-lg bg-red-700 px-7 py-3 font-bold hover:bg-red-600">
            МОЙ АККАУНТ
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-xs text-gray-600">
        © 2026 AVERO RP. PHOENIX WORLD.
      </footer>
    </main>
  );
}
