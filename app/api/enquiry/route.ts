import { NextResponse } from "next/server";
import { SITE } from "@/lib/config";

type EnquiryBody = {
  name?: unknown;
  contact?: unknown;
  services?: unknown;
};

export async function POST(request: Request) {
  let body: EnquiryBody;

  try {
    body = await request.json() as EnquiryBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const services = Array.isArray(body.services)
    ? body.services.filter((service): service is string => typeof service === "string")
    : [];

  if (!name || !contact) {
    return NextResponse.json({ error: "Name and contact are required" }, { status: 400 });
  }

  const form = new FormData();
  form.set("name", name);
  form.set("email", contact.includes("@") ? contact : "");
  form.set("phone", contact.includes("@") ? "" : contact);
  form.set("contact", contact);
  form.set("selected_services", services.join(", "));
  form.set("_subject", "Navbar enquiry — Serio Social");
  form.set("message", `Services selected: ${services.join(", ") || "None"}`);

  try {
    const response = await fetch(SITE.formspreeEndpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: form,
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Unable to send enquiry" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to send enquiry" }, { status: 502 });
  }
}
