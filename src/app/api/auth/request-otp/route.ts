import { NextRequest, NextResponse } from "next/server";
import { normalisePhone } from "@/lib/constants";
import { requestOtp, smsConfigured, OtpError } from "@/lib/server/otp";
import { authConfigured } from "@/lib/server/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const { phone } = await req.json().catch(() => ({}));
  const norm = normalisePhone(phone);
  if (!norm) {
    return NextResponse.json({ error: "Enter a valid 10-digit Indian mobile number." }, { status: 400 });
  }

  if (!authConfigured()) {
    return NextResponse.json({ error: "Sign-in is temporarily unavailable. Please try again later." }, { status: 503 });
  }

  let result;
  try {
    result = await requestOtp(norm);
  } catch (err) {
    if (err instanceof OtpError) {
      const status = err.code === "cooldown" ? 429 : 503;
      return NextResponse.json(
        { error: err.message, code: err.code, retryAfter: err.retryAfterS },
        { status, headers: err.retryAfterS ? { "Retry-After": String(err.retryAfterS) } : undefined },
      );
    }
    throw err;
  }
  return NextResponse.json({
    ok: true,
    phone: norm,
    demo: result.demo,
    smsSent: smsConfigured() && !result.demo,
    // devCode is present only when no SMS provider is configured (test mode).
    devCode: result.devCode,
  });
}
