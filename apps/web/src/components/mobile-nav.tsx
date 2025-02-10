"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/home", label: "Notices" },
  { href: "/absence", label: "Absence" },
  { href: "/settings", label: "You" },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 flex border-t border-ald-navy/10 bg-ald-chalk md:hidden">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className={cn("flex-1 py-3 text-center text-xs uppercase", pathname === item.href ? "text-ald-mustard" : "text-ald-navy/40")}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
