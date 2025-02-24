import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function OfficePage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: me } = await supabase.from("profiles").select("role").eq("id", user!.id).single();
  if (me?.role !== "staff") redirect("/home");
  const { data: rows } = await supabase.from("absences").select("*").order("day");
  const { data: people } = await supabase.from("profiles").select("id, full_name");
  const names = new Map((people || []).map((p) => [p.id, p.full_name]));

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-serif text-5xl">Office</h1>
      <table className="mt-8 w-full text-left text-sm">
        <thead className="text-xs uppercase tracking-wider text-ald-navy/50">
          <tr><th className="py-3">Day</th><th>Child</th><th>Parent</th><th>Reason</th></tr>
        </thead>
        <tbody>
          {(rows || []).map((r) => (
            <tr key={r.id} className="border-t border-ald-navy/15">
              <td className="py-3">{r.day}</td>
              <td>{r.child_name}</td>
              <td>{names.get(r.user_id)}</td>
              <td className="text-ald-navy/60">{r.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
