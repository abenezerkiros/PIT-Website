import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { Resend } from "resend";
// Same helper and spelling as your current /api/booking route.
import { getAdminDb } from "../../../lib/firbase-admin";
import { escapeHtml, inquiryRows, parseInquiry, updatesText, labels, inquiryOrganization } from "../../../lib/inquiries/service";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > 20000) return NextResponse.json({ error: "Your request is too large." }, { status: 413 });
    raw = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  let inquiry;
  try { inquiry = parseInquiry(raw); }
  catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Invalid inquiry." }, { status: 400 }); }

  let document;
  try {
    document = await getAdminDb().collection("bookings").add({
      ...inquiry,
      recordType: "inquiry",
      status: "new",
      source: "website",
      createdAt: FieldValue.serverTimestamp(),
      marketingConsent: {
        optedIn: inquiry.marketingOptIn,
        text: updatesText,
        recordedAt: FieldValue.serverTimestamp(),
      },
      notificationStatus: "pending",
    });
  } catch {
    console.error("Inquiry save failed.");
    return NextResponse.json({ error: "Unable to save your request. Please try again." }, { status: 500 });
  }

  // Once saved, notification failure must not encourage another submission.
  let notificationStatus: "sent" | "failed" = "failed";
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const rows = inquiryRows(inquiry);
    const label = labels[inquiry.inquiryType];
    const { error } = await resend.emails.send({
      from: "Premier Reservations <booking@pitdrives.com>",
      to: ["info@pitdrives.com"],
      replyTo: inquiry.email,
      subject: `New ${label} Inquiry — ${inquiryOrganization(inquiry) || inquiry.contactName}`.replace(/[\r\n]/g, " "),
      text: `${label} inquiry\nReference: ${document.id}\n\n${rows.map(([label,value]) => `${label}: ${value || "Not provided"}`).join("\n")}`,
      html: `<div style="background:#eee7d8;padding:32px 16px;font-family:Arial,sans-serif;color:#20201d"><div style="max-width:680px;margin:auto"><div style="background:#111310;color:#fff;padding:28px"><p style="color:#c8b28c;font-size:11px;letter-spacing:2px">PREMIER INTERNATIONAL TRANSPORTATION</p><h1 style="font-size:27px;font-weight:400">New ${label.toLowerCase()} inquiry</h1></div><div style="background:#fff;padding:28px"><p>Reference: ${escapeHtml(document.id)}</p>${rows.map(([label,value]) => `<div style="padding:14px 0;border-bottom:1px solid #eee"><strong style="font-size:12px;color:#806b43">${escapeHtml(label)}</strong><p style="margin:7px 0;line-height:1.6">${escapeHtml(value || "Not provided").replaceAll("\n", "<br />")}</p></div>`).join("")}<p style="font-size:12px;color:#777">Submitted through pitdrives.com. This is an inquiry, not a confirmed reservation.</p></div></div></div>`,
    });
    if (!error) notificationStatus = "sent";
    else console.error("Inquiry saved; notification failed.");
  } catch { console.error("Inquiry saved; notification failed."); }
  try {
    await document.update({ notificationStatus, notificationAttemptedAt: FieldValue.serverTimestamp() });
  } catch { console.error("Unable to record inquiry notification status."); }
  return NextResponse.json({ success: true, bookingId: document.id }, { status: 201 });
}
