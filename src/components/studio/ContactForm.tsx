"use client";
import { ArrowRight } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { check, LIMITS, topics, type Errors, type Fields } from "@/app/iletisim/form";
import { send } from "@/app/iletisim/send";
import s from "./form.module.css";

const OUT = [0.16, 1, 0.3, 1] as const;
const FAILED = {
  server: "Mesajı şu an gönderemedik. Yazdıkların duruyor, birazdan yeniden dene.",
  wait: "Az önce bir mesajını aldık. Bir dakika sonra yeniden yazabilirsin.",
} as const;

/** Mesaj sitenin içinden gider. JS yokken de sıradan bir form olarak çalışır. */
export function ContactForm() {
  const [state, action, pending] = useActionState(send, { status: "idle" });
  const [live, setLive] = useState<Errors>({});
  const [again, setAgain] = useState<unknown>(null);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();

  const sent = state.status === "sent" && again !== state;
  const old: Partial<Fields> = "fields" in state ? state.fields : {};
  const errors = state.status === "invalid" ? { ...state.errors, ...live } : live;

  // JS varken hataları biz Türkçe gösteririz, yokken tarayıcının kendi denetimi kalır
  useEffect(() => {
    if (form.current) form.current.noValidate = true;
  });
  useEffect(() => {
    if (sent) done.current?.focus({ preventScroll: true });
  }, [sent]);

  const read = () => Object.fromEntries(["name", "email", "topic", "message"].map((k) => [k, String(new FormData(form.current!).get(k) ?? "").trim()])) as Fields;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    const found = check(read());
    setLive(found);
    const first = Object.keys(found)[0];
    if (first) return form.current!.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    const data = new FormData(form.current!);
    startTransition(() => action(data));
  };
  // Hata yalnızca düzeltilirken güncellenir, kullanıcı daha yazarken çıkmaz
  const fix = (key: keyof Fields) => () => errors[key] && setLive((all) => ({ ...all, [key]: check(read())[key] }));

  const props = (key: "name" | "email" | "message") => ({
    id: `iletisim-${key}`,
    name: key,
    required: true,
    maxLength: LIMITS[key],
    defaultValue: old[key],
    onInput: fix(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `iletisim-${key}-hata` : undefined,
    className: s.input,
  });
  const error = (key: keyof Fields) =>
    errors[key] && (
      <p id={`iletisim-${key}-hata`} className={s.error}>
        {errors[key]}
      </p>
    );
  const move = (y: number) => (reduce ? { opacity: 0 } : { opacity: 0, y });

  return (
    <div className={s.box}>
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div key="sent" role="status" className={s.sent} initial={move(24)} animate={{ opacity: 1, y: 0 }} exit={move(-16)} transition={{ duration: 0.6, ease: OUT }}>
            <h2 ref={done} tabIndex={-1} className={`display ${s.thanks}`}>
              Mesajın bizde{state.name ? `, ${state.name.split(" ")[0]}` : ""}.
            </h2>
            <p className={s.note}>Okuyup yazdığın adrese döneceğiz.</p>
            <button type="button" className={s.again} onClick={() => setAgain(state)}>
              Yeni mesaj yaz
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" ref={form} action={action} onSubmit={submit} className={s.form} initial={move(24)} animate={{ opacity: 1, y: 0 }} exit={move(-16)} transition={{ duration: 0.45, ease: OUT }}>
            <div className={s.pair}>
              <div className={s.field}>
                <label htmlFor="iletisim-name">Adın</label>
                <input type="text" autoComplete="name" {...props("name")} />
                {error("name")}
              </div>
              <div className={s.field}>
                <label htmlFor="iletisim-email">E-posta adresin</label>
                <input type="email" inputMode="email" autoComplete="email" spellCheck={false} {...props("email")} />
                {error("email")}
              </div>
            </div>

            <fieldset className={s.topics}>
              <legend>Hangi konuda? (isteğe bağlı)</legend>
              <div>
                {topics.map((t) => (
                  <label key={t}>
                    <input type="radio" name="topic" value={t} defaultChecked={old.topic === t} />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className={s.field}>
              <label htmlFor="iletisim-message">Ne yapmak istiyorsun?</label>
              <textarea rows={3} {...props("message")} />
              {error("message")}
            </div>

            <div className={s.trap} aria-hidden>
              <label htmlFor="iletisim-website">Bu alanı boş bırak</label>
              <input id="iletisim-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            <div className={s.end}>
              <button type="submit" className={s.submit} aria-disabled={pending} data-pending={pending || undefined}>
                <span>{pending ? "Gönderiliyor" : "Gönder"}</span>
                <ArrowRight aria-hidden weight="bold" />
              </button>
              <p role="alert" className={s.failed}>
                {state.status === "failed" && !pending && FAILED[state.reason]}
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
