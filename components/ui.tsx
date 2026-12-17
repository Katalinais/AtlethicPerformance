import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Logo({ size = 40 }: { size?: number }) {
  // `size` = alto en px; el logo es ~2.6:1
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-mark.png"
      alt="MC Athletic Performance"
      height={size}
      style={{ height: size, width: "auto" }}
    />
  );
}

// El acento rojo del isotipo, reproducido como esquirla en la muesca cortada de tarjetas y botones oscuros.
function CutAccent({ size = 14 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute right-0 top-0 bg-brand [clip-path:polygon(100%_0,100%_100%,0_0)]"
      style={{ width: size, height: size }}
    />
  );
}

export function Card({
  className = "",
  tone = "default",
  cut = true,
  children,
  ...p
}: ComponentProps<"div"> & { tone?: "default" | "dark"; cut?: boolean }) {
  const dark = tone === "dark";
  return (
    <div
      className={`relative p-4 ${cut ? "corner-cut" : ""} ${dark ? "bg-paper text-white" : "bg-ink-2 text-paper shadow-[0_1px_1px_rgba(20,19,15,0.04)]"} ${className}`}
      {...p}
    >
      {children}
      {dark && cut && <CutAccent size={16} />}
    </div>
  );
}

export function Button({
  href,
  variant = "primary",
  className = "",
  children,
  ...p
}: {
  href?: string;
  variant?: "primary" | "ghost" | "soft";
  children: ReactNode;
} & ComponentProps<"button">) {
  const styles = {
    primary: "corner-cut-sm bg-paper text-white hover:bg-black",
    ghost:
      "border-b-2 border-line bg-transparent text-paper hover:border-paper",
    soft: "corner-cut-sm bg-ink-3 text-paper hover:bg-line",
  }[variant];
  const cls = `relative inline-flex h-12 items-center justify-center gap-2 px-5 text-sm font-semibold transition active:scale-[0.98] ${styles} ${className}`;
  const inner = (
    <>
      {children}
      {variant === "primary" && <CutAccent size={9} />}
    </>
  );
  if (href)
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  return (
    <button className={cls} {...p}>
      {inner}
    </button>
  );
}

export function Field({
  label,
  suffix,
  ...p
}: { label: string; suffix?: string } & ComponentProps<"input">) {
  return (
    <label className="block">
      <span className="kicker mb-1.5 block">{label}</span>
      <span className="flex h-12 items-center gap-2 border border-line bg-ink-2 px-3 focus-within:border-paper">
        <input
          className="w-full bg-transparent text-base outline-none placeholder:text-muted/50"
          {...p}
        />
        {suffix && <span className="text-sm text-muted">{suffix}</span>}
      </span>
    </label>
  );
}

export function Progress({
  value,
  className = "",
}: {
  value: number;
  className?: string;
}) {
  return (
    <div className={`h-[3px] w-full bg-ink-3 ${className}`}>
      <div
        className="h-full bg-brand"
        style={{ width: `${Math.min(100, value)}%` }}
      />
    </div>
  );
}

export function PageHeader({
  title,
  sub,
  back,
  action,
}: {
  title: string;
  sub?: string;
  back?: string;
  action?: ReactNode;
}) {
  return (
    <header className="mb-6 flex items-start justify-between gap-3 border-b border-line pb-4">
      <div>
        {back && (
          <Link
            href={back}
            className="mb-1 inline-block text-xs text-muted hover:text-paper"
          >
            ← Volver
          </Link>
        )}
        <h1 className="font-display text-3xl font-bold uppercase leading-none">
          {title}
        </h1>
        {sub && <p className="mt-1.5 text-sm text-muted">{sub}</p>}
      </div>
      {action}
    </header>
  );
}

// Todas las iniciales sobre el mismo negro de marca: consistencia en vez de un color al azar por persona.
export function Avatar({ name, size = 44 }: { name: string; size?: number }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return (
    <span
      className="corner-cut-sm grid shrink-0 place-items-center bg-paper font-display font-bold text-white"
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials}
    </span>
  );
}

// Foto de ejemplo (silueta). Si el usuario sube una imagen se muestra solo en pantalla.
export function Photo({
  tone = 0,
  src,
  label,
  className = "",
}: {
  tone?: number;
  src?: string;
  label?: string;
  className?: string;
}) {
  const shade = 88 - (tone % 3) * 4;
  return (
    <div
      className={`relative overflow-hidden corner-cut ${className}`}
      style={{ background: `hsl(40 4% ${shade}%)` }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={label ?? "Foto"}
          className="h-full w-full object-cover"
        />
      ) : (
        <svg
          viewBox="0 0 100 130"
          className="h-full w-full"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden
        >
          <circle cx="50" cy="42" r="15" fill="rgba(20,19,15,.12)" />
          <path
            d="M18 130c0-30 14-52 32-52s32 22 32 52z"
            fill="rgba(20,19,15,.12)"
          />
        </svg>
      )}
      {label && (
        <span className="absolute bottom-0 left-0 bg-paper px-2 py-1 text-[11px] font-medium text-white">
          {label}
        </span>
      )}
    </div>
  );
}

export function Sparkline({
  data,
  className = "",
}: {
  data: number[];
  className?: string;
}) {
  const min = Math.min(...data),
    max = Math.max(...data),
    r = max - min || 1;
  const pts = data.map(
    (v, i) =>
      `${(i / (data.length - 1 || 1)) * 100},${34 - ((v - min) / r) * 28}`,
  );
  return (
    <svg viewBox="0 0 100 40" className={className} preserveAspectRatio="none">
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke="var(--brand)"
        strokeWidth="1.75"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
      {/* Línea de largo cero con punta redonda: se ve como un punto redondo
          aunque el SVG se estire (un <circle> se deformaría en óvalo). */}
      {pts.map((p, i) => (
        <line
          key={i}
          x1={p.split(",")[0]}
          y1={p.split(",")[1]}
          x2={p.split(",")[0]}
          y2={p.split(",")[1]}
          stroke="var(--brand)"
          strokeWidth="5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

export function Stat({
  label,
  value,
  unit,
}: {
  label: string;
  value: string | number;
  unit?: string;
}) {
  return (
    <div>
      <p className="kicker">{label}</p>
      <p className="font-display text-2xl font-bold">
        {value}
        <span className="ml-0.5 text-sm font-medium text-muted">{unit}</span>
      </p>
    </div>
  );
}

// Etiqueta rectangular plana — sin pastillas redondeadas.
export function Tag({
  children,
  tone = "muted",
  className = "",
}: {
  children: ReactNode;
  tone?: "muted" | "brand" | "dark";
  className?: string;
}) {
  const styles = {
    muted: "text-muted",
    brand: "text-brand",
    dark: "bg-paper text-white px-2 py-0.5",
  }[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
