import { useId, useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  enquiryMailtoUrl,
  enquirySchema,
  enquiryWhatsAppUrl,
  mailtoUrl,
  whatsappUrl,
  type Enquiry,
} from "@/lib/contact";

type Channel = "whatsapp" | "email";
type FieldErrors = Partial<Record<keyof Enquiry, string>>;

const fieldClass = "h-12 rounded-lg border-input bg-background px-4 text-base md:text-base";

/**
 * Contact form. There is no server: a valid enquiry opens WhatsApp or the
 * visitor's email app with their message already written.
 */
export function ContactForm() {
  const id = useId();
  const [values, setValues] = useState<Enquiry>({ name: "", business: "", message: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sentVia, setSentVia] = useState<Channel | null>(null);

  const set = (key: keyof Enquiry) => (value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const { [key]: _removed, ...rest } = current;
      return rest;
    });
    setSentVia(null);
  };

  const send = (channel: Channel) => {
    const result = enquirySchema.safeParse(values);
    if (!result.success) {
      const next: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "business" || key === "message") && !next[key]) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    const url =
      channel === "whatsapp" ? enquiryWhatsAppUrl(result.data) : enquiryMailtoUrl(result.data);
    if (!url) return;
    if (channel === "whatsapp") {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = url;
    }
    setSentVia(channel);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    send(whatsappUrl ? "whatsapp" : "email");
  };

  if (!whatsappUrl && !mailtoUrl) {
    return <p className="text-muted-foreground">Contact details are coming soon.</p>;
  }

  const errorId = (key: keyof Enquiry) => `${id}-${key}-error`;
  const describe = (key: keyof Enquiry) =>
    errors[key] ? { "aria-invalid": true, "aria-describedby": errorId(key) } : {};
  const error = (key: keyof Enquiry) =>
    errors[key] ? (
      <p id={errorId(key)} className="mt-1.5 text-sm text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5 text-left">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${id}-name`}>Your name</Label>
          <Input
            id={`${id}-name`}
            autoComplete="name"
            maxLength={100}
            value={values.name}
            onChange={(event) => set("name")(event.target.value)}
            className={`mt-2 ${fieldClass}`}
            {...describe("name")}
          />
          {error("name")}
        </div>
        <div>
          <Label htmlFor={`${id}-business`}>
            Business name <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id={`${id}-business`}
            autoComplete="organization"
            maxLength={100}
            value={values.business}
            onChange={(event) => set("business")(event.target.value)}
            className={`mt-2 ${fieldClass}`}
            {...describe("business")}
          />
          {error("business")}
        </div>
      </div>

      <div>
        <Label htmlFor={`${id}-message`}>What would you like help with?</Label>
        <Textarea
          id={`${id}-message`}
          rows={5}
          maxLength={1000}
          value={values.message}
          onChange={(event) => set("message")(event.target.value)}
          className="mt-2 min-h-32 rounded-lg border-input bg-background px-4 py-3 text-base md:text-base"
          {...describe("message")}
        />
        {error("message")}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        {whatsappUrl ? (
          <Button
            type="button"
            variant="whatsapp"
            size="xl"
            className="w-full sm:flex-1 [&_svg]:size-5"
            onClick={() => send("whatsapp")}
          >
            <WhatsAppIcon />
            Send on WhatsApp
          </Button>
        ) : null}
        {mailtoUrl ? (
          <Button
            type="button"
            variant="hero"
            size="xl"
            className="w-full sm:flex-1 [&_svg]:size-5"
            onClick={() => send("email")}
          >
            <Mail aria-hidden="true" />
            Send by Email
          </Button>
        ) : null}
      </div>

      <p role="status" className="text-sm text-muted-foreground">
        {sentVia === "whatsapp"
          ? "WhatsApp is opening with your message ready. Tap send there to reach us."
          : sentVia === "email"
            ? "Your email app is opening with your message ready. Press send there to reach us."
            : "Your message opens in WhatsApp or your email app, ready to send."}
      </p>
    </form>
  );
}
