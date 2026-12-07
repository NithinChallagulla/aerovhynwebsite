import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import emailjs from "@emailjs/browser";
const {
  VITE_EMAIL_SERVICE: service,
  VITE_EMAIL_TEMPLATE: template,
  VITE_EMAIL_PUBLIC_KEY: key,
} = import.meta.env;
export default function Contact() {
  const [params] = useSearchParams();
  const demo = params.get("topic") === "demo";
  const [state, set] = useState("");
  const enabled = service && template && key;
  return (
    <div className="av">
      <section className="wrap blockAV split">
        <div>
          <small>Contact Aerovhyn</small>
          <h1>{demo ? "Request a Demo" : "Get in touch"}</h1>
          <p>
            Tell us about your fleet, a business enquiry or a potential
            partnership.
          </p>
          <a href="mailto:contact@aerovhyn.in">contact@aerovhyn.in</a>
          <br />
          <a href="tel:+919908041738">+91 99080 41738</a>
          <p>
            Vijayawada, Andhra Pradesh, India
            <br />
            Mon–Fri 9 am–6 pm · Sat 9 am–2 pm IST
          </p>
          <a href="https://maps.google.com/?q=16.517778,80.689444">
            View map ↗
          </a>
        </div>
        <form
          key={String(demo)}
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const data = Object.fromEntries(new FormData(form)) as Record<
              string,
              string
            >;
            if (!enabled) {
              window.location.href =
                "mailto:contact@aerovhyn.in?subject=" +
                encodeURIComponent(data.subject) +
                "&body=" +
                encodeURIComponent(
                  data.message +
                    "\n" +
                    data.from_name +
                    " · " +
                    data.from_email,
                );
              set(
                "Send the draft in your email app, or email contact@aerovhyn.in directly.",
              );
              return;
            }
            set("Sending…");
            try {
              await emailjs.send(service, template, data, {
                publicKey: key,
                limitRate: { throttle: 10000 },
              });
              form.reset();
              set("Message sent. Thank you.");
            } catch {
              set(
                "Delivery failed. Please try again or email contact@aerovhyn.in.",
              );
            }
          }}
        >
          <label>
            Enquiry type
            <select
              name="subject"
              defaultValue={demo ? "CDMP demo" : "Business enquiry"}
            >
              <option>Business enquiry</option>
              <option>CDMP demo</option>
              <option>Partnership</option>
            </select>
          </label>
          <label>
            Name
            <input name="from_name" required pattern=".*\S.*" maxLength={100} />
          </label>
          <label>
            Email
            <input name="from_email" type="email" required maxLength={200} />
          </label>
          <label>
            Message
            <textarea name="message" required maxLength={1200} rows={4} />
          </label>
          <button className="action" disabled={state === "Sending…"}>
            {enabled ? "Send enquiry" : "Open email draft"} ↗
          </button>
          <div role="status">{state}</div>
        </form>
      </section>
    </div>
  );
}
