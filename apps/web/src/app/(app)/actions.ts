"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function reportAbsence(formData: FormData) {
  const supabase = createClient();
  const child = String(formData.get("child") || "").trim();
  const day = String(formData.get("day") || "");
  const reason = String(formData.get("reason") || "").trim();
  if (!child || !day || !reason) return;
  await supabase.rpc("report_absence", { child, day, reason });
  revalidatePath("/home");
  revalidatePath("/absence");
}

export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
}
