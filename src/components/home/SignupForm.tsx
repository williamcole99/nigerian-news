"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import s from "./SignupForm.module.css";

// The 36 states and the Federal Capital Territory.
const STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta",
  "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT Abuja", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina",
  "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau",
  "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

// National number without a leading 0 or +234, e.g. "8012345678".
const digits = (v: string) => v.replace(/\D/g, "").replace(/^0+/, "").replace(/^234/, "");

// "Prefer a text from us?": name, phone number and state, checked before it is accepted.
export default function SignupForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const stateRef = useRef<HTMLSelectElement>(null);
  const okRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("");
  const [invalid, setInvalid] = useState({ name: false, phone: false, state: false });
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) okRef.current?.focus();
  }, [done]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const bad = { name: !name.trim(), phone: digits(phone).length < 10, state: !state };
    setInvalid(bad);
    phoneRef.current?.setCustomValidity(bad.phone && phone ? "Enter your 10-digit number, e.g. 801 234 5678." : "");
    const first = bad.name ? nameRef : bad.phone ? phoneRef : bad.state ? stateRef : null;
    if (first) {
      first.current?.focus();
      formRef.current?.reportValidity();
      return;
    }
    // TODO: send { name, phone: "+234" + digits(phone), state } to the lead store once the backend is chosen.
    setName("");
    setPhone("");
    setState("");
    setDone(true);
  }

  return (
    <section className={s.signup}>
      <Container>
        <h2>Prefer a text from us?</h2>
        <p className={s.sub}>Leave your number and we&apos;ll send you the WhatsApp link and updates from your state.</p>
        <form ref={formRef} className={s.form} onSubmit={onSubmit} noValidate>
          <label htmlFor="name">
            Your name
            <input
              ref={nameRef}
              id="name"
              name="name"
              autoComplete="name"
              enterKeyHint="next"
              maxLength={80}
              required
              value={name}
              aria-invalid={invalid.name || undefined}
              onChange={(e) => {
                setName(e.target.value);
                setInvalid((v) => ({ ...v, name: false }));
              }}
            />
          </label>
          <label htmlFor="phone">
            Phone number
            <span className={s.ph}>
              <span className={s.prefix} aria-hidden="true">
                +234
              </span>
              <input
                ref={phoneRef}
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                enterKeyHint="next"
                placeholder="801 234 5678"
                maxLength={18}
                pattern="[0-9 ()-]*"
                required
                value={phone}
                aria-invalid={invalid.phone || undefined}
                onChange={(e) => {
                  const d = e.target.value.replace(/\D/g, "");
                  setPhone(d);
                  e.target.setCustomValidity("");
                  if (digits(d).length >= 10) setInvalid((v) => ({ ...v, phone: false }));
                }}
              />
            </span>
          </label>
          <label htmlFor="state">
            State
            <select
              ref={stateRef}
              id="state"
              name="state"
              required
              value={state}
              aria-invalid={invalid.state || undefined}
              onChange={(e) => {
                setState(e.target.value);
                setInvalid((v) => ({ ...v, state: false }));
              }}
            >
              <option value="">Choose your state</option>
              {STATES.map((st) => (
                <option key={st}>{st}</option>
              ))}
            </select>
          </label>
          {!done && (
            <Button type="submit" data-ph-capture-attribute-name="signup_submit">
              Keep me updated
            </Button>
          )}
          <div ref={okRef} className={`${s.ok} ${done ? s.shown : ""}`} role="status" aria-live="polite" tabIndex={-1}>
            {done && <>Thank you, you&apos;re on the list. Tap &ldquo;Join on WhatsApp&rdquo; to get in now.</>}
          </div>
          <p className={s.consent}>
            By sending your number you agree to receive campaign messages. Reply STOP at any time. We never sell your details.
          </p>
        </form>
      </Container>
    </section>
  );
}
