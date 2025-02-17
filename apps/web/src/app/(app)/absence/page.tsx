import { reportAbsence } from "../actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/server";

export default async function AbsencePage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: mine } = await supabase.from("absences").select("*").eq("user_id", user!.id).order("day", { ascending: false });

  return (
    <div className="mx-auto max-w-md">
      <h1 className="font-serif text-5xl">Absence</h1>
      <p className="mt-2 text-sm text-ald-navy/60">Tell the office before 8:30. A phone call still works.</p>
      <form action={reportAbsence} className="mt-8 space-y-4">
        <label className="block text-sm">Child<Input name="child" required className="mt-1" /></label>
        <label className="block text-sm">Day<Input name="day" type="date" required className="mt-1" /></label>
        <label className="block text-sm">Reason<Input name="reason" required className="mt-1" /></label>
        <Button type="submit">Send to office</Button>
      </form>
      <ul className="mt-10 space-y-2 text-sm text-ald-navy/60">
        {(mine || []).map((m) => (
          <li key={m.id}>{m.child_name} · {m.day} · {m.reason}</li>
        ))}
      </ul>
    </div>
  );
}
