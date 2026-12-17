"use client";
import { AppShell, userItems } from "@/components/nav";
import { currentUser } from "@/lib/mock-data";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell
      items={userItems}
      account={{ name: currentUser.name, role: "Atleta" }}
    >
      {children}
    </AppShell>
  );
}
