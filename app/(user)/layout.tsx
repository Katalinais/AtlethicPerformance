"use client";
import { AppShell, userItems } from "@/components/nav";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell items={userItems}>{children}</AppShell>;
}
