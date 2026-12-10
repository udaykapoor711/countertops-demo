// Handles the Contact Us form as a plain HTML POST (no client JavaScript).
//
// Delivery: set CONTACT_WEBHOOK_URL to an endpoint that accepts JSON
// (e.g. a form/email service or automation webhook). Until it is set, the
// visitor is sent to a page asking them to call, so no enquiry is silently lost.

const clean = (v: FormDataEntryValue | null, max = 2000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

function go(request: Request, path: string) {
  return Response.redirect(new URL(path, request.url), 303);
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return go(request, "/contact-us/not-sent");
  }

  // Honeypot: real visitors never see this field.
  if (clean(form.get("company"))) return go(request, "/contact-us/thank-you");

  const data = {
    name: clean(form.get("name"), 200),
    email: clean(form.get("email"), 200),
    phone: clean(form.get("phone"), 50),
    project: clean(form.get("project"), 100),
    materials: form.getAll("materials").map((m) => clean(m, 50)).filter(Boolean),
    message: clean(form.get("message")),
    submittedAt: new Date().toISOString(),
  };

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
  if (!data.name || !emailOk || !data.message) return go(request, "/contact-us/not-sent");

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    console.warn("Contact form received but CONTACT_WEBHOOK_URL is not set; message not delivered.");
    return go(request, "/contact-us/not-sent");
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("Contact form delivery failed:", err);
    return go(request, "/contact-us/not-sent");
  }

  return go(request, "/contact-us/thank-you");
}
