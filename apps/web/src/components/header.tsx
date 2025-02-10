export function Header({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-between border-b border-ald-navy/10 px-6 py-3 text-sm">
      <p>{name}</p>
      <span className="text-xs text-ald-navy/40">Term 2 · 2025</span>
    </div>
  );
}
