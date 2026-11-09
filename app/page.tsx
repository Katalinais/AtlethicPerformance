import Link from "next/link";
import { Button } from "@/components/ui";

export default function Login() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-6 py-10">
      <div className="flex-1" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-full.png"
        alt="MC Athletic Performance"
        className="w-48"
      />
      <p className="kicker mt-5">Acceso</p>
      <h1 className="font-display -mt-1 text-4xl font-bold uppercase leading-none">
        Entrar
      </h1>
      <form className="mt-8 space-y-5" action="/inicio">
        <label className="block border-b border-line pb-2 focus-within:border-paper">
          <span className="kicker">Correo</span>
          <input
            defaultValue="laura@ejemplo.com"
            type="email"
            aria-label="Correo"
            className="w-full bg-transparent pt-1 text-base outline-none"
          />
        </label>
        <label className="block border-b border-line pb-2 focus-within:border-paper">
          <span className="kicker">Contraseña</span>
          <input
            defaultValue="password"
            type="password"
            aria-label="Contraseña"
            className="w-full bg-transparent pt-1 text-base outline-none"
          />
        </label>
        <Button href="/inicio" className="w-full">
          Entrar
        </Button>
      </form>
      <Link
        href="/entrenador"
        className="mt-5 block text-sm text-muted hover:text-paper"
      >
        Entrar como entrenador →
      </Link>
      <div className="flex-1" />
      <p className="text-center text-[11px] text-muted/70">
        Prototipo visual · datos de ejemplo
      </p>
    </main>
  );
}
