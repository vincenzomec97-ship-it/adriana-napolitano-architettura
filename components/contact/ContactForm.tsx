"use client";

import Link from "next/link";
import {
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  useRef,
  useState,
} from "react";

import type { ContactContent } from "@/content/contact";
import {
  type AnalyticsEventName,
  type AnalyticsParameters,
  emitAnalyticsEvent,
} from "@/lib/analytics";

import styles from "./ContactForm.module.css";

type ContactFormProps = Readonly<{
  content: ContactContent["form"];
}>;

type FormValues = {
  requestType: string;
  name: string;
  email: string;
  phone: string;
  locality: string;
  projectPhase: string;
  budget: string;
  timing: string;
  message: string;
  privacy: boolean;
  website: string;
};

type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;
type SubmissionState = "idle" | "loading" | "success" | "error";

const initialValues: FormValues = {
  requestType: "",
  name: "",
  email: "",
  phone: "",
  locality: "",
  projectPhase: "",
  budget: "",
  timing: "",
  message: "",
  privacy: false,
  website: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const minimumCompletionTime = 3000;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.requestType) {
    errors.requestType = "Seleziona il tipo di richiesta.";
  }

  if (values.name.trim().length < 2) {
    errors.name = "Inserisci almeno 2 caratteri.";
  }

  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Inserisci un indirizzo e-mail valido.";
  }

  if (values.locality.trim().length < 2) {
    errors.locality = "Indica la località dell’immobile o della richiesta.";
  }

  if (!values.projectPhase) {
    errors.projectPhase = "Seleziona la fase più vicina al tuo caso.";
  }

  if (!values.timing) {
    errors.timing = "Indica una tempistica orientativa.";
  }

  const messageLength = values.message.trim().length;
  if (messageLength < 40) {
    errors.message = "Racconta il contesto usando almeno 40 caratteri.";
  } else if (messageLength > 1500) {
    errors.message = "Il messaggio non può superare 1500 caratteri.";
  }

  if (!values.privacy) {
    errors.privacy = "È necessario accettare l’informativa privacy.";
  }

  return errors;
}

function emitFormEvent(
  event: AnalyticsEventName,
  parameters: AnalyticsParameters = {},
) {
  emitAnalyticsEvent(event, { ...parameters, page: "contatti" });
}

export function ContactForm({ content }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submissionState, setSubmissionState] =
    useState<SubmissionState>("idle");
  const [isDemoSubmission, setIsDemoSubmission] = useState(false);
  const [formStartedAt, setFormStartedAt] = useState(() => Date.now());
  const hasStarted = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim();

  function registerStart() {
    if (!hasStarted.current) {
      hasStarted.current = true;
      emitFormEvent("form_open");
    }
  }

  function updateField(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const target = event.target;
    const name = target.name as FieldName;
    const value =
      target instanceof HTMLInputElement && target.type === "checkbox"
        ? target.checked
        : target.value;

    setValues((current) => ({ ...current, [name]: value }));

    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  }

  function validateField(
    event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const name = event.target.name as FieldName;
    const fieldError = validate(values)[name];

    if (fieldError) {
      setErrors((current) => ({ ...current, [name]: fieldError }));
    }
  }

  function resetForm() {
    setValues(initialValues);
    setErrors({});
    setSubmissionState("idle");
    setIsDemoSubmission(false);
    setFormStartedAt(Date.now());
    hasStarted.current = false;
    window.requestAnimationFrame(() => {
      formRef.current?.querySelector<HTMLElement>("input, select, textarea")?.focus();
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submissionState === "loading") {
      return;
    }

    if (values.website) {
      setValues(initialValues);
      setSubmissionState("success");
      setIsDemoSubmission(true);
      return;
    }

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmissionState("error");
      emitFormEvent("form_validation_error", {
        error_type: "validation",
      });
      window.requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus();
      });
      return;
    }

    if (Date.now() - formStartedAt < minimumCompletionTime) {
      setSubmissionState("error");
      setErrors({
        message:
          "Attendi qualche secondo e controlla i dati prima di inviare la richiesta.",
      });
      emitFormEvent("form_submit_error", {
        error_type: "completion_time",
      });
      window.requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>("#message")?.focus();
      });
      return;
    }

    setSubmissionState("loading");
    setErrors({});

    if (!endpoint) {
      await new Promise((resolve) => window.setTimeout(resolve, 650));
      setValues(initialValues);
      setIsDemoSubmission(true);
      setSubmissionState("success");
      emitFormEvent("form_demo_complete", { mode: "demo" });
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          requestType: values.requestType,
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          locality: values.locality.trim(),
          projectPhase: values.projectPhase,
          budget: values.budget,
          timing: values.timing,
          message: values.message.trim(),
          privacy: values.privacy,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Contact form request failed");
      }

      setValues(initialValues);
      setIsDemoSubmission(false);
      setSubmissionState("success");
      emitFormEvent("form_submit_success", { mode: "live" });
    } catch {
      setSubmissionState("error");
      emitFormEvent("form_submit_error", {
        error_type: "network_or_service",
      });
    }
  }

  if (submissionState === "success") {
    return (
      <div className={styles.successPanel} role="status" tabIndex={-1}>
        <p className={styles.statusLabel}>
          {isDemoSubmission ? "Simulazione completata" : "Richiesta inviata"}
        </p>
        <h3>
          {isDemoSubmission
            ? "Il flusso funziona correttamente."
            : "Grazie per aver raccontato il tuo progetto."}
        </h3>
        <p>
          {isDemoSubmission
            ? "Questa versione dimostrativa non ha trasmesso né salvato i dati inseriti. L’invio reale sarà attivato soltanto dopo aver scelto e configurato il servizio."
            : "La richiesta è stata ricevuta. Adriana potrà leggere il contesto e rispondere usando i recapiti indicati."}
        </p>
        <button className={styles.secondaryButton} type="button" onClick={resetForm}>
          Compila una nuova richiesta
        </button>
      </div>
    );
  }

  return (
    <form
      className={styles.form}
      ref={formRef}
      onFocus={registerStart}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className={styles.fieldFull}>
        <label htmlFor="requestType">
          Tipo di richiesta <span aria-hidden="true">*</span>
        </label>
        <select
          id="requestType"
          name="requestType"
          value={values.requestType}
          onChange={updateField}
          onBlur={validateField}
          aria-invalid={Boolean(errors.requestType)}
          aria-describedby={errors.requestType ? "requestType-error" : undefined}
          required
        >
          <option value="">Seleziona un’opzione</option>
          {content.requestTypes.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.requestType ? (
          <span className={styles.error} id="requestType-error">
            {errors.requestType}
          </span>
        ) : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="name">
          Nome e cognome <span aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={updateField}
          onBlur={validateField}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          maxLength={100}
          required
        />
        {errors.name ? (
          <span className={styles.error} id="name-error">
            {errors.name}
          </span>
        ) : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="email">
          E-mail <span aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={values.email}
          onChange={updateField}
          onBlur={validateField}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          maxLength={160}
          required
        />
        {errors.email ? (
          <span className={styles.error} id="email-error">
            {errors.email}
          </span>
        ) : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="phone">Telefono (facoltativo)</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={updateField}
          maxLength={30}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="locality">
          Località dell’immobile <span aria-hidden="true">*</span>
        </label>
        <input
          id="locality"
          name="locality"
          type="text"
          autoComplete="address-level2"
          value={values.locality}
          onChange={updateField}
          onBlur={validateField}
          aria-invalid={Boolean(errors.locality)}
          aria-describedby={errors.locality ? "locality-error" : undefined}
          maxLength={120}
          required
        />
        {errors.locality ? (
          <span className={styles.error} id="locality-error">
            {errors.locality}
          </span>
        ) : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="projectPhase">
          Fase del progetto <span aria-hidden="true">*</span>
        </label>
        <select
          id="projectPhase"
          name="projectPhase"
          value={values.projectPhase}
          onChange={updateField}
          onBlur={validateField}
          aria-invalid={Boolean(errors.projectPhase)}
          aria-describedby={errors.projectPhase ? "projectPhase-error" : undefined}
          required
        >
          <option value="">Seleziona un’opzione</option>
          {content.projectPhases.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.projectPhase ? (
          <span className={styles.error} id="projectPhase-error">
            {errors.projectPhase}
          </span>
        ) : null}
      </div>

      <div className={styles.field}>
        <label htmlFor="budget">Budget indicativo (facoltativo)</label>
        <select
          id="budget"
          name="budget"
          value={values.budget}
          onChange={updateField}
        >
          <option value="">Seleziona un’opzione</option>
          {content.budgets.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className={styles.hint}>
          Aiuta a comprendere la scala, non genera un preventivo automatico.
        </span>
      </div>

      <div className={styles.field}>
        <label htmlFor="timing">
          Tempistica orientativa <span aria-hidden="true">*</span>
        </label>
        <select
          id="timing"
          name="timing"
          value={values.timing}
          onChange={updateField}
          onBlur={validateField}
          aria-invalid={Boolean(errors.timing)}
          aria-describedby={errors.timing ? "timing-error" : undefined}
          required
        >
          <option value="">Seleziona un’opzione</option>
          {content.timings.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.timing ? (
          <span className={styles.error} id="timing-error">
            {errors.timing}
          </span>
        ) : null}
      </div>

      <div className={styles.fieldFull}>
        <label htmlFor="message">
          Racconta il progetto <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={values.message}
          onChange={updateField}
          onBlur={validateField}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "message-hint message-error" : "message-hint"
          }
          minLength={40}
          maxLength={1500}
          rows={7}
          required
        />
        <div className={styles.fieldMeta}>
          <span className={styles.hint} id="message-hint">
            Immobile, necessità, materiali disponibili e dubbi principali.
          </span>
          <span>{values.message.length}/1500</span>
        </div>
        {errors.message ? (
          <span className={styles.error} id="message-error">
            {errors.message}
          </span>
        ) : null}
      </div>

      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="website">Sito web</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={updateField}
        />
      </div>

      <div className={styles.consent}>
        <input
          id="privacy"
          name="privacy"
          type="checkbox"
          checked={values.privacy}
          onChange={updateField}
          aria-invalid={Boolean(errors.privacy)}
          aria-describedby={errors.privacy ? "privacy-error" : undefined}
          required
        />
        <label htmlFor="privacy">
          Ho letto l’
          <Link href="/privacy" prefetch={false}>
            informativa privacy
          </Link>
          . Il testo è dimostrativo e dovrà essere validato prima della
          pubblicazione reale. <span aria-hidden="true">*</span>
        </label>
        {errors.privacy ? (
          <span className={styles.error} id="privacy-error">
            {errors.privacy}
          </span>
        ) : null}
      </div>

      {submissionState === "error" && Object.keys(errors).length === 0 ? (
        <div className={styles.formAlert} role="alert">
          Non è stato possibile inviare la richiesta. Riprova oppure utilizza
          i contatti diretti indicati nella pagina.
        </div>
      ) : null}

      <div className={styles.submitRow}>
        <button
          className={styles.submitButton}
          type="submit"
          disabled={submissionState === "loading"}
        >
          {submissionState === "loading"
            ? "Invio in corso..."
            : endpoint
              ? "Invia la richiesta"
              : "Prova l’invio dimostrativo"}
        </button>
        <p aria-live="polite">
          {endpoint
            ? "I dati saranno inviati al servizio configurato."
            : "Modalità demo: i dati non verranno trasmessi né salvati."}
        </p>
      </div>
    </form>
  );
}
