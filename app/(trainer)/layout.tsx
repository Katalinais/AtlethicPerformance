"use client";
import { AppShell, trainerItems } from "@/components/nav";

export default function TrainerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell
      items={trainerItems}
      account={{ name: "Entrenador", role: "Cuenta de entrenador" }}
    >
      {children}
    </AppShell>
  );
}
