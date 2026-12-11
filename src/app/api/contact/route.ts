import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const RECAPTCHA_VERIFY_URL = "https://www.google.com/recaptcha/api/siteverify";
const RECAPTCHA_EXPECTED_ACTION = "contact_form";

function cleanEnv(value: string | undefined): string {
  return (value ?? "").trim().replace(/^["']|["']$/g, "");
}

interface RecaptchaVerifyResponse {
  success: boolean;
  score?: number;
  action?: string;
  challenge_ts?: string;
  hostname?: string;
  "error-codes"?: string[];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();
    const recaptchaToken = String(body.recaptchaToken || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const recaptchaSecret = cleanEnv(process.env.RECAPTCHA_SECRET_KEY);
    if (!recaptchaSecret) {
      console.error(
        "[AF Contact Form] Missing RECAPTCHA_SECRET_KEY environment variable."
      );
      return NextResponse.json(
        { error: "reCAPTCHA not configured" },
        { status: 500 }
      );
    }

    if (!recaptchaToken) {
      return NextResponse.json(
        { error: "Missing reCAPTCHA token", code: "recaptcha_failed" },
        { status: 400 }
      );
    }

    const rawMinScore = cleanEnv(process.env.RECAPTCHA_MIN_SCORE);
    const parsedMinScore = rawMinScore ? Number(rawMinScore) : 0.5;
    const minScore =
      Number.isFinite(parsedMinScore) &&
      parsedMinScore >= 0 &&
      parsedMinScore <= 1
        ? parsedMinScore
        : 0.5;

    const verifyParams = new URLSearchParams({
      secret: recaptchaSecret,
      response: recaptchaToken,
    });
    const forwardedFor = request.headers.get("x-forwarded-for");
    const remoteIp =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip")?.trim() ||
      "";
    if (remoteIp) {
      verifyParams.set("remoteip", remoteIp);
    }

    const verifyRes = await fetch(RECAPTCHA_VERIFY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: verifyParams.toString(),
      signal: AbortSignal.timeout(8000),
    });

    if (!verifyRes.ok) {
      console.error(
        "[AF Contact Form] reCAPTCHA verification HTTP error:",
        verifyRes.status
      );
      return NextResponse.json(
        { error: "reCAPTCHA verification failed", code: "recaptcha_failed" },
        { status: 502 }
      );
    }

    const verifyData = (await verifyRes.json()) as RecaptchaVerifyResponse;
    const isScoreValid =
      typeof verifyData.score === "number" && verifyData.score >= minScore;
    const isActionValid = verifyData.action === RECAPTCHA_EXPECTED_ACTION;

    if (!verifyData.success || !isScoreValid || !isActionValid) {
      console.warn("[AF Contact Form] reCAPTCHA rejected submission:", {
        success: verifyData.success,
        score: verifyData.score,
        minScore,
        action: verifyData.action,
        errorCodes: verifyData["error-codes"],
      });
      return NextResponse.json(
        { error: "reCAPTCHA verification failed", code: "recaptcha_failed" },
        { status: 403 }
      );
    }

    const host = cleanEnv(process.env.SMTP_HOST);
    const rawPort = cleanEnv(process.env.SMTP_PORT);
    const parsedPort = rawPort ? Number(rawPort) : 465;
    const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;
    const rawSecure = cleanEnv(process.env.SMTP_SECURE).toLowerCase();
    const secure = rawSecure
      ? rawSecure === "true" || rawSecure === "1" || rawSecure === "yes"
      : port === 465;
    const user = cleanEnv(process.env.SMTP_USER);
    const pass = process.env.SMTP_PASS;
    const to =
      cleanEnv(process.env.CONTACT_TO_EMAIL) || "contacto@afcargasydescargas.com";

    if (!host || !user || !pass) {
      console.error("[AF Contact Form] Missing SMTP environment variables.");
      return NextResponse.json(
        { error: "SMTP not configured" },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
      auth: {
        user,
        pass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "No proporcionado");
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");
    const dateStr = new Intl.DateTimeFormat("es-MX", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "America/Monterrey",
    }).format(new Date());

    const plainText = [
      "AF CARGAS Y DESCARGAS S.A. DE C.V.",
      "Nuevo mensaje recibido desde el formulario de contacto web",
      "========================================================",
      "",
      `Fecha: ${dateStr}`,
      `Nombre: ${name}`,
      `Correo electrónico: ${email}`,
      `Teléfono: ${phone || "No proporcionado"}`,
      "",
      "Mensaje:",
      message,
      "",
      "--------------------------------------------------------",
      "AF Cargas y Descargas S.A. de C.V.",
      "Juan Odonojú #987, Col. Virreyes Colonial, CP 25225, Saltillo, Coahuila, México.",
      "Tel. (844) 416-0870 | https://afcargasydescargas.com",
    ].join("\n");

    const brandedHtml = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nuevo contacto — AF Cargas y Descargas</title>
</head>
<body style="margin:0;padding:24px 12px;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#01233e;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background-color:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
    <!-- Header -->
    <tr>
      <td style="background-color:#01233e;padding:28px 32px;border-bottom:5px solid #fea01e;">
        <p style="margin:0 0 6px;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#fea01e;">
          SITIO WEB CORPORATIVO
        </p>
        <h1 style="margin:0;font-size:22px;line-height:1.2;color:#ffffff;letter-spacing:0.5px;">
          AF CARGAS Y DESCARGAS
        </h1>
        <p style="margin:8px 0 0;font-size:13px;color:#cbd5e1;">
          Nuevo mensaje recibido desde el formulario de contacto
        </p>
      </td>
    </tr>

    <!-- Contact Details -->
    <tr>
      <td style="padding:28px 32px 12px;">
        <p style="margin:0 0 14px;font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:#64748b;">
          Datos del remitente
        </p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">
          <tr>
            <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;width:130px;font-size:13px;font-weight:bold;color:#475569;">
              Nombre
            </td>
            <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:bold;color:#01233e;">
              ${safeName}
            </td>
          </tr>
          <tr>
            <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:13px;font-weight:bold;color:#475569;">
              Correo
            </td>
            <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:14px;color:#01233e;">
              <a href="mailto:${safeEmail}" style="color:#01233e;text-decoration:underline;">${safeEmail}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:13px;font-weight:bold;color:#475569;">
              Teléfono
            </td>
            <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:14px;color:#01233e;">
              ${safePhone}
            </td>
          </tr>
          <tr>
            <td style="padding:12px 16px;font-size:13px;font-weight:bold;color:#475569;">
              Fecha
            </td>
            <td style="padding:12px 16px;font-size:13px;color:#475569;">
              ${escapeHtml(dateStr)}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Message Body -->
    <tr>
      <td style="padding:16px 32px 28px;">
        <p style="margin:0 0 10px;font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:#64748b;">
          Mensaje
        </p>
        <div style="padding:18px 20px;background-color:#f8fafc;border-left:4px solid #fea01e;border-radius:6px;font-size:15px;line-height:1.65;color:#0f172a;">
          ${safeMessage}
        </div>

        <div style="margin-top:24px;">
          <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: Contacto AF Cargas y Descargas - ${name}`)}" style="display:inline-block;padding:12px 24px;background-color:#fea01e;color:#01233e;font-size:13px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;text-decoration:none;border-radius:6px;">
            Responder a ${safeName}
          </a>
        </div>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color:#f8fafc;padding:18px 32px;border-top:1px solid #e2e8f0;">
        <p style="margin:0;font-size:12px;line-height:1.6;color:#64748b;">
          <strong>AF Cargas y Descargas S.A. de C.V.</strong><br />
          Juan Odonojú #987, Col. Virreyes Colonial, CP 25225, Saltillo, Coahuila, México.<br />
          Tel. (844) 416-0870 · Servicio de Ferrocarril Crossdock
        </p>
      </td>
    </tr>
  </table>
</body>
</html>
    `.trim();

    await transporter.sendMail({
      from: `"AF Cargas y Descargas" <${user}>`,
      to,
      subject: `Contacto web AF Cargas y Descargas - ${name}`,
      text: plainText,
      html: brandedHtml,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[AF Contact Form] SMTP error:", {
      host: cleanEnv(process.env.SMTP_HOST),
      port: cleanEnv(process.env.SMTP_PORT) || "465",
      secure: cleanEnv(process.env.SMTP_SECURE) || "(auto)",
      error,
    });
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
