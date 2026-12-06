"use client";

import { FormEvent, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Link } from "@/i18n/navigation";
import { Arrow } from "./icons/Arrow";

gsap.registerPlugin(useGSAP);

type Values = {
  name: string;
  contact: string;
  email: string;
  phone: string;
  city: string;
  propertyType: "house" | "building" | "other";
  units: string;
  notes: string;
};

type Field = keyof Values;

const initial: Values = {
  name: "",
  contact: "",
  email: "",
  phone: "",
  city: "",
  propertyType: "building",
  units: "",
  notes: "",
};

const order: Field[] = ["name", "contact", "email", "phone", "city"];

type Props = {
  variant?: "compact" | "full";
};

export function LeadForm({ variant = "full" }: Props) {
  const t = useTranslations("form");
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;
  const root = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const full = variant === "full";

  function validate(v: Values) {
    const e: Partial<Record<Field, string>> = {};
    const isEmail = (x: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.trim());
    const isPhone = (x: string) => !x.includes("@") && x.replace(/[^\d]/g, "").length >= 6;
    if (!v.name.trim()) e.name = t("errorName");
    if (full) {
      if (!v.email.trim()) e.email = t("errorRequired");
      else if (!isEmail(v.email)) e.email = t("errorEmail");
      if (!isPhone(v.phone)) e.phone = t("errorPhone");
    } else if (!isEmail(v.contact) && !isPhone(v.contact)) {
      e.contact = v.contact.includes("@") ? t("errorEmail") : t("errorContact");
    }
    if (!v.city.trim()) e.city = t("errorCity");
    return e;
  }

  function set<K extends Field>(key: K, value: Values[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched) setErrors(validate(next));
  }

  const { contextSafe } = useGSAP({ scope: root });

  const lift = contextSafe(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".lead-success", {
        y: 28,
        rotation: -1.5,
        transformOrigin: "0% 100%",
        duration: 0.9,
        ease: "expo.out",
      });
    });
  });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);
    const e = validate(values);
    setErrors(e);
    const first = order.find((f) => e[f]);
    if (first) {
      document.getElementById(id(first))?.focus();
      return;
    }
    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 700));
    setStatus("success");
    requestAnimationFrame(lift);
  }

  function reset() {
    setValues(initial);
    setErrors({});
    setTouched(false);
    setStatus("idle");
  }

  const errorCount = Object.keys(errors).length;

  const input = (
    field: "name" | "contact" | "email" | "phone" | "city",
    type: string,
    autoComplete: string,
    extra?: { inputMode?: "tel" | "email" | "text"; span?: boolean },
  ) => (
    <div className={`field min-w-0 ${extra?.span ? "col-span-2 sm:col-span-1" : ""}`}>
      <label htmlFor={id(field)}>{t(field)}</label>
      <input
        id={id(field)}
        name={field}
        type={type}
        autoComplete={autoComplete}
        inputMode={extra?.inputMode}
        value={values[field]}
        required
        aria-invalid={errors[field] ? true : undefined}
        aria-describedby={errors[field] ? id(`${field}-err`) : undefined}
        onChange={(e) => set(field, e.target.value)}
      />
      {errors[field] ? (
        <span id={id(`${field}-err`)} className="error">
          {errors[field]}
        </span>
      ) : null}
    </div>
  );

  return (
    <div ref={root}>
      {status === "success" ? (
        <div className="lead-success" role="status" aria-live="polite">
          <p className="display t-2 text-ink">{t("successTitle")}</p>
          <p className="mt-4 max-w-[46ch] text-ink-soft">
            {t("successBody", { name: values.name.trim().split(" ")[0], city: values.city.trim() })}
          </p>
          <button type="button" onClick={reset} className="text-link mt-6">
            {t("again")}
          </button>
        </div>
      ) : (
        <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-4">
          <div aria-live="assertive" className="contents">
            {touched && errorCount > 0 ? (
              <p className="bg-red px-3 py-2 text-[0.95rem] font-semibold text-chalk">
                {t("errorSummary")}
              </p>
            ) : null}
          </div>

          {full ? (
            <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-4">
              {input("name", "text", "name", { span: true })}
              {input("city", "text", "address-level2", { span: true })}
              {input("email", "email", "email", { inputMode: "email" })}
              {input("phone", "tel", "tel", { inputMode: "tel" })}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-4">
              {input("name", "text", "name")}
              {input("contact", "text", "email", { inputMode: "email" })}
              <div className="col-span-2">{input("city", "text", "address-level2")}</div>
            </div>
          )}

          {full ? (
          <fieldset className="field">
            <legend className="mb-1.5">{t("propertyType")}</legend>
            <div className="choice">
              {(["house", "building", "other"] as const).map((k) => (
                <span key={k} className="contents">
                  <input
                    type="radio"
                    id={id(`type-${k}`)}
                    name="propertyType"
                    value={k}
                    checked={values.propertyType === k}
                    onChange={() => set("propertyType", k)}
                  />
                  <label htmlFor={id(`type-${k}`)}>{t(`propertyTypes.${k}`)}</label>
                </span>
              ))}
            </div>
          </fieldset>
          ) : null}

          {full ? (
            <>
              <div className="field sm:max-w-[16rem]">
                <label htmlFor={id("units")}>{t("units")}</label>
                <input
                  id={id("units")}
                  name="units"
                  inputMode="numeric"
                  aria-describedby={id("units-hint")}
                  value={values.units}
                  onChange={(e) => set("units", e.target.value.replace(/[^\d]/g, ""))}
                />
                <span id={id("units-hint")} className="hint">
                  {t("unitsHint")}
                </span>
              </div>
              <div className="field">
                <label htmlFor={id("notes")}>{t("notes")}</label>
                <textarea
                  id={id("notes")}
                  name="notes"
                  placeholder={t("notesPlaceholder")}
                  value={values.notes}
                  onChange={(e) => set("notes", e.target.value)}
                />
              </div>
            </>
          ) : null}

          <div className="mt-2 flex flex-col gap-4">
            <span className="slip-wrap self-stretch sm:self-start">
              <button
                type="submit"
                className="slip slip-red w-full sm:w-auto"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? t("submitting") : t("submit")}
                {status === "submitting" ? null : <Arrow />}
              </button>
            </span>
            <p className="text-[0.875rem] leading-snug text-ink-soft">
              {t("privacyNote")}{" "}
              <Link href="/privacy" className="text-link">
                {t("privacyLink")}
              </Link>
              <br />
              <span className="bill mt-1 inline-block text-[0.75rem] uppercase">{t("demo")}</span>
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
