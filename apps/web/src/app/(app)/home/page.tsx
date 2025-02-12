import { format, parseISO } from "date-fns";
import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const supabase = createClient();
  const { data: rows } = await supabase.from("notices").select("*").order("posted_at", { ascending: false });

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-serif text-5xl">Notices</h1>
      <ul className="mt-10 divide-y divide-ald-navy/15">
        {(rows || []).map((r) => (
          <li key={r.id} className="py-6">
            <p className="text-xs uppercase tracking-widest text-ald-mustard">{format(parseISO(r.posted_at), "EEE d MMM")}</p>
            <p className="mt-1 font-serif text-2xl">{r.title}</p>
            <p className="mt-2 text-sm text-ald-navy/70">{r.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
