import { Avatar, Card, PageHeader, Progress } from "@/components/ui";
import { challenge } from "@/lib/mock-data";

export default function Retos() {
  const pct = (challenge.done / challenge.total) * 100;
  return (
    <div className="space-y-4">
      <PageHeader
        title="Retos semanales"
        sub="Compite contigo y con tu gimnasio"
      />
      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <Card tone="dark">
          <div className="flex items-center justify-between">
            <span className="kicker text-white/50">Reto activo</span>
            <span className="text-xs text-white/50">
              Termina en {challenge.endsIn}
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold leading-tight">
            {challenge.title}
          </h2>
          <p className="mt-1 text-sm text-white/60">{challenge.desc}</p>
          <div className="mt-6 flex items-end gap-4">
            <p className="font-display text-5xl font-bold leading-none">
              {challenge.done}
              <span className="text-2xl text-white/40">/{challenge.total}</span>
            </p>
            <div className="flex-1 pb-1">
              <Progress value={pct} className="!bg-white/15" />
              <p className="mt-2 text-sm text-white/70">
                Te falta {challenge.total - challenge.done} sesión para
                completarlo
              </p>
            </div>
          </div>
        </Card>
        <Card>
          <h3 className="mb-3 text-[15px] font-semibold">Ranking</h3>
          <ul className="divide-y divide-line">
            {challenge.ranking.map((r, i) => (
              <li key={r.name} className="flex items-center gap-3 py-2.5">
                <span className="font-display w-5 text-lg font-bold text-muted">
                  {i + 1}
                </span>
                <Avatar name={r.name} size={34} />
                <span
                  className={`flex-1 text-sm ${r.me ? "font-semibold" : ""}`}
                >
                  {r.name}
                  {r.me && <span className="ml-1.5 text-brand">·</span>}
                </span>
                <span className="text-sm font-semibold">{r.score} ses.</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
