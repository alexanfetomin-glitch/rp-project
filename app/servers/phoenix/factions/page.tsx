import Link from "next/link";

const factions = [
  {
    name: "LSPD",
    title: "ПОЛИЦИЯ",
    type: "Государственная организация",
    description: "Охрана общественного порядка, патрулирование города, задержание преступников и расследование правонарушений.",
    color: "border-blue-500/30"
  },
  {
    name: "FBI",
    title: "ФЕДЕРАЛЬНОЕ БЮРО",
    type: "Государственная организация",
    description: "Борьба с организованной преступностью, федеральные расследования и обеспечение национальной безопасности.",
    color: "border-sky-500/30"
  },
  {
    name: "GOV",
    title: "ПРАВИТЕЛЬСТВО",
    type: "Государственная организация",
    description: "Управление штатом, принятие законов, государственные учреждения и развитие экономики.",
    color: "border-yellow-500/30"
  },
  {
    name: "EMS",
    title: "МЕДИЦИНСКАЯ СЛУЖБА",
    type: "Государственная организация",
    description: "Лечение жителей, экстренная медицинская помощь и работа больниц города.",
    color: "border-green-500/30"
  },
  {
    name: "MAFIA",
    title: "МАФИИ",
    type: "Криминальная организация",
    description: "Организованные преступные группировки, собственная иерархия, влияние и территориальные конфликты.",
    color: "border-red-700/40"
  },
  {
    name: "GANGS",
    title: "УЛИЧНЫЕ БАНДЫ",
    type: "Криминальная организация",
    description: "Уличные группировки, борьба за районы, репутацию и влияние в городе.",
    color: "border-orange-500/30"
  }
];

export default function PhoenixFactionsPage() {
  return (
    <main className="min-h-screen bg-[#080808] px-5 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <Link href="/" className="text-2xl font-black tracking-widest">
            <span className="text-white">A</span><span className="text-red-600">VERO</span>
          </Link>
          <Link href="/servers/phoenix" className="text-sm font-bold text-red-400">
            ← НАЗАД К PHOENIX
          </Link>
        </header>

        <section className="py-16 text-center">
          <p className="text-xs font-bold tracking-[0.4em] text-red-500">
            PHOENIX ROLEPLAY
          </p>
          <h1 className="mt-4 text-4xl font-black sm:text-6xl">
            ФРАКЦИИ <span className="text-red-600">PHOENIX</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Выбери свой путь. Служи закону, управляй городом
            или создай собственную криминальную империю.
          </p>
        </section>

        <section className="grid gap-5 pb-20 sm:grid-cols-2 lg:grid-cols-3">
          {factions.map((faction) => (
            <article
              key={faction.name}
              className={`rounded-2xl border ${faction.color} bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:bg-white/[0.06]`}
            >
              <p className="text-xs font-bold tracking-widest text-red-500">
                {faction.type}
              </p>
              <h2 className="mt-4 text-3xl font-black">{faction.name}</h2>
              <h3 className="mt-2 text-sm font-bold text-gray-300">
                {faction.title}
              </h3>
              <p className="mt-5 min-h-20 text-sm leading-7 text-gray-400">
                {faction.description}
              </p>
              <div className="mt-6 border-t border-white/10 pt-5 text-xs font-bold tracking-wider text-yellow-500">
                СКОРО ОТКРЫТИЕ
              </div>
            </article>
          ))}
        </section>

        <footer className="border-t border-white/10 py-8 text-center text-xs text-gray-600">
          © 2026 AVERO RP — PHOENIX FACTIONS
        </footer>
      </div>
    </main>
  );
}
