import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Simple honeypot field to discourage automated spam.
    if (body.website) return NextResponse.json({ ok: true });

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const subject = String(body.subject ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !subject || message.length < 10) {
      return NextResponse.json({ error: "Please complete all fields with a valid message." }, { status: 400 });
    }
    if (name.length > 100 || email.length > 254 || subject.length > 150 || message.length > 4000) {
      return NextResponse.json({ error: "One or more fields are too long." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!supabase) {
      return NextResponse.json({ error: "Contact form is not configured yet. Please try again later." }, { status: 503 });
    }

    const { error } = await supabase.from("contact_messages").insert({
      name, email, subject, message,
    });
    if (error) {
      console.error("Supabase contact insert error:", error.message);
      return NextResponse.json({ error: "We couldn't save your message. Please try again later." }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 });
  }
}
