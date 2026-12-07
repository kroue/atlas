"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CircleAlert, CircleCheck, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  contactSchema,
  serviceOptions,
  type ContactInput,
} from "@/lib/contact-schema"
import { budgetRanges } from "@/content/company"
import { getService } from "@/content/services"
import { site, whatsappHref } from "@/content/site"
import { submitContact } from "@/app/contact/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const selectClass =
  "h-11 w-full rounded-lg border border-input bg-white px-3 text-base text-body aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20"

/** The message as it is pre-filled in WhatsApp. */
function whatsappMessage(v: ContactInput) {
  const details = [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    v.phone && `Phone: ${v.phone}`,
    v.company && `Company: ${v.company}`,
    `Budget: ${v.budget}`,
  ].filter(Boolean)
  return [
    `Hello ${site.name}, I would like to ask about ${v.service}.`,
    details.join("\n"),
    v.message,
  ].join("\n\n")
}

export function ContactForm({
  delivery,
}: {
  /** "whatsapp" while email delivery is not configured: the message opens in WhatsApp, ready to send. */
  delivery: "email" | "whatsapp"
}) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [serverError, setServerError] = useState("")
  const [waLink, setWaLink] = useState("")
  const successRef = useRef<HTMLDivElement>(null)
  const errorRef = useRef<HTMLDivElement>(null)

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
      website: "",
    },
    mode: "onTouched",
  })

  // Prefill the service from "Request a Quote" links (?service=slug). Read on mount to keep the page fully static.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service")
    const service = slug ? getService(slug) : undefined
    if (service) setValue("service", service.title as ContactInput["service"])
  }, [setValue])

  useEffect(() => {
    if (status === "success") successRef.current?.focus()
    if (status === "error") errorRef.current?.focus()
  }, [status])

  const onSubmit = async (values: ContactInput) => {
    setServerError("")
    if (delivery === "whatsapp") {
      if (values.website) return // honeypot
      const link = whatsappHref(whatsappMessage(values))
      setWaLink(link)
      window.open(link, "_blank", "noopener,noreferrer")
      reset()
      setStatus("success")
      return
    }
    try {
      const result = await submitContact(values)
      if (result.ok) {
        reset()
        setStatus("success")
        return
      }
      for (const [field, message] of Object.entries(result.fieldErrors ?? {})) {
        setError(field as keyof ContactInput, { message })
      }
      setServerError(result.error)
      setStatus("error")
    } catch {
      setServerError(
        "Something went wrong while sending. Please check your connection and try again.",
      )
      setStatus("error")
    }
  }

  if (status === "success" && delivery === "whatsapp") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="border-success/30 shadow-card rounded-xl border bg-white p-8"
      >
        <CircleCheck className="text-success size-8" aria-hidden />
        <h2 className="mt-4 text-2xl font-bold">
          Your message is ready in WhatsApp.
        </h2>
        <p className="text-muted-ink mt-3">
          WhatsApp has opened in a new tab with your message filled in. Press
          send there and we will reply within one working day. If it did not
          open, use the button below.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <a href={waLink} target="_blank" rel="noopener noreferrer">
              Open WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
          <Button variant="outline" onClick={() => setStatus("idle")}>
            Write another message
          </Button>
        </div>
      </div>
    )
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="border-success/30 shadow-card rounded-xl border bg-white p-8"
      >
        <CircleCheck className="text-success size-8" aria-hidden />
        <h2 className="mt-4 text-2xl font-bold">
          Thank you, your message is on its way.
        </h2>
        <p className="text-muted-ink mt-3">
          We read every enquiry and will reply by email within one working day.
          If it is urgent, call or message us on WhatsApp.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="card-base p-6 sm:p-8"
      aria-labelledby="contact-form-title"
    >
      <h2 id="contact-form-title" className="text-2xl font-bold">
        Tell us about your project
      </h2>
      <p className="text-muted-ink mt-2 text-[15px]">
        Fields marked <span aria-hidden>*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {status === "error" && serverError ? (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="border-error/30 bg-error/5 text-error mt-6 flex gap-3 rounded-lg border p-4 text-[15px]"
        >
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
          <p>{serverError}</p>
        </div>
      ) : null}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="Full name"
          required
          error={errors.name?.message}
        >
          <Input
            id="name"
            autoComplete="name"
            {...aria("name", errors.name)}
            {...register("name")}
          />
        </Field>
        <Field id="email" label="Email" required error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            {...aria("email", errors.email)}
            {...register("email")}
          />
        </Field>
        <Field id="phone" label="Phone" error={errors.phone?.message}>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            {...aria("phone", errors.phone)}
            {...register("phone")}
          />
        </Field>
        <Field id="company" label="Company" error={errors.company?.message}>
          <Input
            id="company"
            autoComplete="organization"
            {...aria("company", errors.company)}
            {...register("company")}
          />
        </Field>
        <Field
          id="service"
          label="Service needed"
          required
          error={errors.service?.message}
        >
          <select
            id="service"
            className={selectClass}
            {...aria("service", errors.service)}
            {...register("service")}
          >
            <option value="">Choose a service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id="budget"
          label="Budget range"
          required
          error={errors.budget?.message}
        >
          <select
            id="budget"
            className={selectClass}
            {...aria("budget", errors.budget)}
            {...register("budget")}
          >
            <option value="">Choose a range</option>
            {budgetRanges.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id="message"
          label="Message"
          required
          error={errors.message?.message}
          className="sm:col-span-2"
        >
          <Textarea
            id="message"
            rows={6}
            className="min-h-36"
            placeholder="What do you need, and is there a deadline?"
            {...aria("message", errors.message)}
            {...register("message")}
          />
        </Field>
      </div>

      {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
      <div
        aria-hidden
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden />
              Sending your message
            </>
          ) : delivery === "whatsapp" ? (
            "Send via WhatsApp"
          ) : (
            "Send message"
          )}
        </Button>
        <p className="text-muted-ink text-sm">
          {delivery === "whatsapp"
            ? "Your message opens in WhatsApp, ready to send. "
            : null}
          We use your details only to reply. See our{" "}
          <Link href="/privacy" className="text-link font-medium">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  )
}

function aria(id: string, error: unknown) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  }
}

function Field({
  id,
  label,
  required,
  error,
  className,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id} className="text-navy-900 text-[15px] font-semibold">
        {label}
        {required ? (
          <>
            <span aria-hidden className="text-error">
              *
            </span>
            <span className="sr-only">(required)</span>
          </>
        ) : null}
      </Label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          className="text-error flex items-start gap-1.5 text-sm"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          {error}
        </p>
      ) : null}
    </div>
  )
}
