"use server";
import nodemailer from "nodemailer";
import { site } from "@/data/site";
import { check, type Fields, type FormState } from "./form";

/** Sunucu örneği başına basit fren: aynı e-posta dakikada bir mesaj gönderebilir */
const sent = new Map<string, number>();
const MINUTE = 60_000;

export async function send(_: FormState, data: FormData): Promise<FormState> {
  const text = (key: string) => String(data.get(key) ?? "").trim();
  const fields: Fields = { name: text("name"), email: text("email"), topic: text("topic"), message: text("message") };

  // İnsanların görmediği alan doluysa gönderen bottur, başarılı görünür ama posta çıkmaz
  if (text("website")) return { status: "sent", name: fields.name };

  const errors = check(fields);
  if (Object.keys(errors).length) return { status: "invalid", errors, fields };

  const now = Date.now();
  for (const [email, at] of sent) if (now - at > MINUTE) sent.delete(email);
  const sender = fields.email.toLowerCase();
  if (sent.has(sender)) return { status: "failed", fields, reason: "wait" };

  const { SMTP_EMAIL: user, SMTP_PASSWORD: pass, SMTP_HOST = "smtp.gmail.com", SMTP_PORT = "465" } = process.env;
  if (!user || !pass) {
    console.error("İletişim formu: SMTP_EMAIL ya da SMTP_PASSWORD tanımlı değil");
    return { status: "failed", fields, reason: "server" };
  }

  sent.set(sender, now);
  try {
    const port = Number(SMTP_PORT);
    await nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user, pass } }).sendMail({
      from: { name: site.brand, address: user },
      to: user,
      replyTo: { name: fields.name, address: fields.email },
      subject: `${site.brand}: ${fields.name}${fields.topic ? `, ${fields.topic}` : ""}`,
      text: [`Ad: ${fields.name}`, `E-posta: ${fields.email}`, `Konu: ${fields.topic || "belirtilmedi"}`, "", fields.message].join("\n"),
    });
    return { status: "sent", name: fields.name };
  } catch (error) {
    sent.delete(sender);
    console.error("İletişim formu gönderilemedi:", error instanceof Error ? error.message : error);
    return { status: "failed", fields, reason: "server" };
  }
}
