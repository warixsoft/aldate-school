export type Profile = { id: string; full_name: string; email: string | null; role: "parent" | "staff" };
export type Notice = { id: string; title: string; body: string; posted_at: string };
export type Absence = { id: string; user_id: string; child_name: string; day: string; reason: string };
