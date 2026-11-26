/**
 * Optional Cloudflare Pages Function for handling public marketing enquiries.
 * Keep this isolated from the authenticated Web Command origin and operational secrets.
 *
 * Configure `CONTACT_FORWARD_WEBHOOK` or `CONTACT_DESTINATION_EMAIL` via Cloudflare Pages
 * secrets before wiring `VITE_CONTACT_ENDPOINT=/api/enquiries`.
 */

interface EnquiryPayload {
  fullName?: unknown;
  workEmail?: unknown;
  organization?: unknown;
  roleType?: unknown;
  enquiryType?: unknown;
  message?: unknown;
  website?: unknown;
}

interface Env {
  CONTACT_FORWARD_WEBHOOK?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const onRequestPost = async (context: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  const { request, env } = context;

  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  // Honeypot trap
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return Response.json({ ok: true }, { status: 202 });
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const workEmail = typeof body.workEmail === "string" ? body.workEmail.trim() : "";
  const organization = typeof body.organization === "string" ? body.organization.trim() : "";
  const roleType = typeof body.roleType === "string" ? body.roleType.trim() : "";
  const enquiryType = typeof body.enquiryType === "string" ? body.enquiryType.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 2000) : "";

  if (fullName.length < 2 || fullName.length > 120) {
    return Response.json({ error: "Please provide a valid full name." }, { status: 400 });
  }
  if (!EMAIL_PATTERN.test(workEmail) || workEmail.length > 160) {
    return Response.json({ error: "Please provide a valid work email." }, { status: 400 });
  }
  if (organization.length < 2 || organization.length > 160) {
    return Response.json({ error: "Please provide your organization name." }, { status: 400 });
  }
  if (!roleType || !enquiryType) {
    return Response.json(
      { error: "Role type and nature of enquiry are required." },
      { status: 400 },
    );
  }

  if (!env.CONTACT_FORWARD_WEBHOOK) {
    return Response.json(
      {
        error:
          "Enquiry forwarding is not configured yet on this deployment. No message was sent.",
      },
      { status: 503 },
    );
  }

  const forwardRes = await fetch(env.CONTACT_FORWARD_WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source: "black-carapace-marketing",
      receivedAt: new Date().toISOString(),
      fullName,
      workEmail,
      organization,
      roleType,
      enquiryType,
      message,
    }),
  });

  if (!forwardRes.ok) {
    return Response.json(
      { error: "Unable to record enquiry right now. Please try again later." },
      { status: 502 },
    );
  }

  return Response.json(
    { ok: true },
    {
      status: 201,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
};
