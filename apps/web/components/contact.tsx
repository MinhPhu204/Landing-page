"use client"
import { useState } from "react"
import { Turnstile } from "@marsidev/react-turnstile"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Checkbox } from "@workspace/ui/components/checkbox"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@workspace/ui/components/dialog"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import { Textarea } from "@workspace/ui/components/textarea"
import { useTranslations } from "next-intl"

const errorCodes = [
  "required",
  "invalid_email",
  "invalid_phone",
  "field_too_long",
  "send_failed",
  "captcha_required",
  "captcha_failed",
  "captcha_invalid",
] as const

type ErrorCode = (typeof errorCodes)[number]

function isErrorCode(code: unknown): code is ErrorCode {
  return typeof code === "string" && errorCodes.includes(code as ErrorCode)
}

function Required() {
  return (
    <span className="ml-0.5 text-red-500" aria-hidden="true">
      *
    </span>
  )
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="mt-1 text-xs text-red-500">{message}</p>
}

const Contact = () => {
  const t = useTranslations("Contact")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [acceptTerms, setAcceptTerms] = useState(false)

  const validate = (
    data: Record<string, FormDataEntryValue | null>,
    termsChecked: boolean
  ) => {
    const errs: Record<string, string> = {}
    const req = t("errors.fieldRequired")

    if (!String(data.fullName ?? "").trim()) errs.fullName = req
    if (!String(data.jobTitle ?? "").trim()) errs.jobTitle = req
    if (!String(data.phone ?? "").trim()) errs.phone = req
    if (!String(data.email ?? "").trim()) errs.email = req
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email))) {
      errs.email = t("errors.invalid_email")
    }
    if (!String(data.company ?? "").trim()) errs.company = req
    if (!String(data.industry ?? "").trim()) errs.industry = req
    if (!String(data.message ?? "").trim()) errs.message = req

    if (!termsChecked) {
      errs.acceptTerms = t("errors.accept_terms")
    }

    return errs
  }
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null)
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setSuccess(false)

    const form = e.currentTarget
    const formData = new FormData(form)
    const data = {
      fullName: formData.get("fullName"),
      jobTitle: formData.get("jobTitle"),
      company: formData.get("company"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      industry: formData.get("industry"),
      message: formData.get("message"),
      honeypot: formData.get("honeypot"),
      turnstileToken,
    }

    const errs = validate(data, acceptTerms)
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs)
      setError(t("errors.required"))

      const firstErrorField = Object.keys(errs)[0]
      if (firstErrorField) {
        const element = document.getElementById(firstErrorField)
        if (element) {
          element.focus()
        }
      }
      return
    }
    if (!turnstileToken) {
      setError(t("errors.captcha_required"))
      return
    }

    setFieldErrors({})
    setLoading(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSuccess(true)
        form.reset()
        setAcceptTerms(false)
        setTurnstileToken(null)
      } else {
        const resData = (await response.json()) as {
          code?: string
          error?: string
        }
        if (isErrorCode(resData.code)) {
          setError(t(`errors.${resData.code}`))
        } else {
          setError(resData.error || t("errors.unknown"))
        }
      }
    } catch (err) {
      console.error(err)
      setError(t("errors.unknown"))
    } finally {
      setLoading(false)
    }
  }

  const clearField = (name: string) => {
    setFieldErrors((prev) => {
      if (!prev[name]) return prev
      const next = { ...prev }
      delete next[name]
      return next
    })
  }

  return (
    <div id="dang-ky" className="flex w-full scroll-mt-24 justify-center">
      <div className="w-full max-w-lg rounded-xl border bg-muted p-1">
        <Card className="relative isolate rounded-lg bg-background shadow-none lg:ms-auto dark:border-foreground/20">
          <CardHeader className="gap-2 text-center">
            {/* Prominent centered title */}
            <CardTitle className="text-center text-2xl leading-tight font-bold text-foreground md:text-3xl">
              {t("title")}
            </CardTitle>
            <CardDescription className="text-center text-sm text-muted-foreground">
              {t("description")}
            </CardDescription>
          </CardHeader>

          <CardContent className="mt-2">
            <form onSubmit={handleSubmit} noValidate>
              {/* Honeypot (bot trap) */}
              <input
                type="text"
                name="honeypot"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px] h-px w-px overflow-hidden opacity-0"
              />

              <div className="grid grid-cols-1 gap-y-5">
                {/* Họ và tên * */}
                <div>
                  <Label htmlFor="fullName" className="inline-block text-muted-foreground">
                    {t("fullName")}<Required />
                  </Label>
                  <Input
                    className="mt-2"
                    id="fullName"
                    name="fullName"
                    placeholder={t("fullNamePlaceholder")}
                    onChange={() => clearField("fullName")}
                    aria-invalid={!!fieldErrors.fullName}
                  />
                  <FieldError message={fieldErrors.fullName} />
                </div>

                {/* Chức danh * */}
                <div>
                  <Label htmlFor="jobTitle" className="inline-block text-muted-foreground">
                    {t("jobTitle")}<Required />
                  </Label>
                  <Input
                    className="mt-2"
                    id="jobTitle"
                    name="jobTitle"
                    placeholder={t("jobTitlePlaceholder")}
                    onChange={() => clearField("jobTitle")}
                    aria-invalid={!!fieldErrors.jobTitle}
                  />
                  <FieldError message={fieldErrors.jobTitle} />
                </div>

                {/* Công ty/Tổ chức */}
                <div>
                  <Label htmlFor="company" className="inline-block text-muted-foreground">
                    {t("company")}<Required />
                  </Label>
                  <Input
                    className="mt-2"
                    id="company"
                    name="company"
                    placeholder={t("companyPlaceholder")}
                    onChange={() => clearField("company")}
                    aria-invalid={!!fieldErrors.company}
                  />
                  <FieldError message={fieldErrors.company} />
                </div>

                {/* Số điện thoại * */}
                <div>
                  <Label htmlFor="phone" className="inline-block text-muted-foreground">
                    {t("phone")}<Required />
                  </Label>
                  <Input
                    className="mt-2"
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder={t("phonePlaceholder")}
                    onInput={(e) => {
                      e.currentTarget.value = e.currentTarget.value.replace(
                        /[^0-9+\-\s()]/g,
                        ""
                      )
                    }}
                    onChange={() => clearField("phone")}
                    aria-invalid={!!fieldErrors.phone}
                  />
                  <FieldError message={fieldErrors.phone} />
                </div>

                {/* Email * */}
                <div>
                  <Label htmlFor="email" className="inline-block text-muted-foreground">
                    {t("email")}<Required />
                  </Label>
                  <Input
                    className="mt-2"
                    id="email"
                    name="email"
                    type="email"
                    placeholder={t("email")}
                    onChange={() => clearField("email")}
                    aria-invalid={!!fieldErrors.email}
                  />
                  <FieldError message={fieldErrors.email} />
                </div>

                {/* Lĩnh vực doanh nghiệp * */}
                <div>
                  <Label htmlFor="industry" className="inline-block text-muted-foreground">
                    {t("industry")}<Required />
                  </Label>
                  <Select
                    name="industry"
                    onValueChange={() => clearField("industry")}
                  >
                    <SelectTrigger
                      className="mt-2 w-full"
                      id="industry"
                      aria-invalid={!!fieldErrors.industry}
                    >
                      <SelectValue placeholder={t("industryPlaceholder")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="finance">
                        {t("industryOptions.finance")}
                      </SelectItem>
                      <SelectItem value="retail">
                        {t("industryOptions.retail")}
                      </SelectItem>
                      <SelectItem value="manufacturing">
                        {t("industryOptions.manufacturing")}
                      </SelectItem>
                      <SelectItem value="services">
                        {t("industryOptions.services")}
                      </SelectItem>
                      <SelectItem value="other">
                        {t("industryOptions.other")}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FieldError message={fieldErrors.industry} />
                </div>

                {/* Tin nhắn * */}
                <div>
                  <Label htmlFor="message" className="inline-block text-muted-foreground">
                    {t("message")}<Required />
                  </Label>
                  <Textarea
                    className="mt-2"
                    id="message"
                    name="message"
                    placeholder={t("message")}
                    rows={4}
                    onChange={() => clearField("message")}
                    aria-invalid={!!fieldErrors.message}
                  />
                  <FieldError message={fieldErrors.message} />
                </div>

                {/* Terms checkbox */}
                <div>
                  <div className="mt-2 flex items-start gap-3">
                    <Checkbox
                      id="acceptTerms"
                      name="acceptTerms"
                      className="mt-1"
                      checked={acceptTerms}
                      onCheckedChange={(checked) => {
                        setAcceptTerms(!!checked)
                        clearField("acceptTerms")
                      }}
                      aria-invalid={!!fieldErrors.acceptTerms}
                    />
                    <div className="block leading-relaxed font-normal text-muted-foreground">
                      <Label
                        htmlFor="acceptTerms"
                        className="inline cursor-pointer font-normal"
                      >
                        {t("agree")}
                      </Label>{" "}
                      <Dialog>
                        <DialogTrigger
                          className="font-medium text-primary hover:underline"
                          type="button"
                        >
                          {t("terms")}
                        </DialogTrigger>
                        <DialogContent className="max-h-[80vh] overflow-y-auto sm:max-w-[600px]">
                          <DialogHeader>
                            <DialogTitle className="text-xl text-primary">
                              {t("termsModal.title")}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4 py-4 text-sm text-muted-foreground">
                            <div>
                              <h3 className="font-bold text-foreground">
                                {t("termsModal.section1Title")}
                              </h3>
                              <p className="mt-1 leading-relaxed">
                                {t("termsModal.section1Body")}
                              </p>
                            </div>
                            <div>
                              <h3 className="font-bold text-foreground">
                                {t("termsModal.section2Title")}
                              </h3>
                              <p className="mt-1 leading-relaxed">
                                {t("termsModal.section2Body")}
                              </p>
                            </div>
                          </div>
                          <DialogFooter>
                            <DialogClose asChild>
                              <Button
                                type="button"
                                className="w-full sm:w-auto"
                              >
                                {t("termsModal.close")}
                              </Button>
                            </DialogClose>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      .
                    </div>
                  </div>
                  <FieldError message={fieldErrors.acceptTerms} />
                </div>

                {/* Cloudflare Turnstile */}
                <div className="mt-4 flex justify-center">
                  <Turnstile
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                    onSuccess={(token) => {
                      setTurnstileToken(token)
                      setError("")
                    }}
                    onExpire={() => setTurnstileToken(null)}
                  />
                </div>
              </div>

              {/* API-level error */}
              {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

              {/* Success */}
              {success && (
                <p className="mt-4 text-sm text-green-600 dark:text-green-500">
                  {t("success")}
                </p>
              )}

              <Button className="mt-6 w-full" size="lg" disabled={loading}>
                {loading ? t("sending") : t("submit")}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Contact
