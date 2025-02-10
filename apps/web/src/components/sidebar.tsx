"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function TopNav({ staff }: { staff: boolean }) {
  const pathname = usePathname();
  const items = [
    { href: "/home", label: "Notices" },
    { href: "/absence", label: "Absence" },
    { href: "/settings", label: "You" },
  ];
  return (
    <header className="flex items-center justify-between bg-ald-navy px-6 py-4 text-ald-chalk">
      <Link href="/home" className="font-serif text-xl">Aldate</Link>
      <nav className="flex gap-5 text-xs uppercase tracking-wider">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className={cn(pathname === item.href ? "text-ald-mustard" : "text-ald-chalk/60")}>
            {item.label}
          </Link>
        ))}
        {staff ? (
          <Link href="/office" className={cn(pathname === "/office" ? "text-ald-mustard" : "text-ald-chalk/60")}>Office</Link>
        ) : null}
      </nav>
    </header>
  );
}
