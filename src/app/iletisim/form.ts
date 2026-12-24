import { services } from "@/data/site";

export type Fields = { name: string; email: string; topic: string; message: string };
export type Errors = Partial<Record<keyof Fields, string>>;
export type FormState =
  | { status: "idle" }
  | { status: "invalid"; errors: Errors; fields: Fields }
  | { status: "failed"; fields: Fields; reason: "server" | "wait" }
  | { status: "sent"; name: string };

export const LIMITS = { name: 80, email: 160, message: 4000 } as const;
export const topics = services.map((s) => s.name as string);

/** Aynı kurallar tarayıcıda ve sunucuda çalışır */
export function check({ name, email, topic, message }: Fields): Errors {
  const errors: Errors = {};
  if (!name) errors.name = "Adını yaz, sana nasıl hitap edeceğimizi bilelim.";
  else if (name.length > LIMITS.name || /[\r\n]/.test(name)) errors.name = "Ad en fazla 80 karakter olabilir.";
  if (!email) errors.email = "E-posta adresini yaz, yanıtı oraya göndereceğiz.";
  else if (email.length > LIMITS.email || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(email)) errors.email = "Bu adres eksik görünüyor. Örnek: ad@site.com";
  if (topic && !topics.includes(topic)) errors.topic = "Listeden bir konu seç.";
  if (message.length < 10) errors.message = "Bir iki cümleyle ne yapmak istediğini anlat.";
  else if (message.length > LIMITS.message) errors.message = "Mesaj en fazla 4000 karakter olabilir.";
  return errors;
}
