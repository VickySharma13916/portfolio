import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Silently accept honeypot triggers so bots don't retry
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name." },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Message should be at least 10 characters." },
      { status: 400 }
    );
  }

  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  if (!scriptUrl) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Contact form endpoint is not configured yet. Set GOOGLE_APPS_SCRIPT_URL in .env.local or Vercel.",
      },
      { status: 503 }
    );
  }

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        name,
        email,
        subject: subject || "General Inquiry",
        message,
      }),
      redirect: "manual",
    });

    // Google Apps Script returns 302 -> script.googleusercontent.com (which must be fetched with GET)
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      if (location) {
        const redirectRes = await fetch(location, { method: "GET" });
        const text = await redirectRes.text();
        if (redirectRes.ok) {
          try {
            const parsed = JSON.parse(text) as { ok?: boolean; error?: string };
            if (parsed.ok === false) {
              return NextResponse.json(
                { ok: false, error: parsed.error || "Apps Script returned an error." },
                { status: 502 }
              );
            }
          } catch {
            // Non-JSON 200 still means the sheet append likely succeeded
          }
          return NextResponse.json({ ok: true });
        }
        console.error("[contact] Redirect fetch failed:", redirectRes.status, text.slice(0, 300));
        return NextResponse.json(
          {
            ok: false,
            error: `Google Sheet returned HTTP ${redirectRes.status}. Verify Apps Script access is set to "Anyone".`,
          },
          { status: 502 }
        );
      }
    }

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error("[contact] Apps Script failed:", res.status, errText.slice(0, 300));
      return NextResponse.json(
        {
          ok: false,
          error: `Google Apps Script returned HTTP ${res.status}. Ensure it is deployed as a Web App with access set to "Anyone".`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Network error:", err);
    return NextResponse.json(
      { ok: false, error: "Network error while sending message." },
      { status: 502 }
    );
  }
}
