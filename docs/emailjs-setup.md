# EmailJS Dual-Email Configuration Guide — BERNACLE Contact Form

The `/contact` inquiry form (`src/components/contact/ContactForm.tsx`) uses `@emailjs/browser` to send **two independent emails** on valid submission:

1. **Internal inquiry notification** (`template_i6yeb8n`) → `sales@bernacle.com`
2. **Customer acknowledgement / auto-reply** (`template_77f5eha`) → visitor's `{{from_email}}`

---

## 1. Final Configuration Mapping

| Setting | Confirmed Value / Status | Environment Variable |
| :--- | :--- | :--- |
| **EmailJS Service ID** | `service_9tesa4g` | `NEXT_PUBLIC_EMAILJS_SERVICE_ID` |
| **Internal notification Template ID** | `template_i6yeb8n` | `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` |
| **Customer acknowledgement Template ID** | `template_77f5eha` | `NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID` |
| **EmailJS Public Key** | Stored in local `.env.local` *(never commit)* | `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` |

> **Important:** The application reads **all** credentials exclusively from environment variables — nothing is hardcoded in `src/`.

---

## 2. Internal Notification Template (`template_i6yeb8n`)

- **Recipient (`To Email`):** `sales@bernacle.com` *(or `{{to_email}}`)*
- **Reply To:** `{{from_email}}`
- **Purpose:** Complete website inquiry notification with all form fields.
- **Eight variables sent by `ContactForm.tsx`:**

| Variable | Source Field | Fallback When Empty |
| :--- | :--- | :--- |
| `{{from_name}}` | Full name *(required)* | — |
| `{{from_email}}` | Work email *(required)* | — |
| `{{company}}` | Company / organization | `Not provided` |
| `{{service}}` | Service interest label *(required)* | — |
| `{{description}}` | Project / problem description *(required, ≥20 chars)* | — |
| `{{budget}}` | Budget range label | `Not specified` |
| `{{contact_method}}` | Preferred contact method label | `No preference` |
| `{{to_email}}` | Recipient inbox | `sales@bernacle.com` |

---

## 3. Customer Acknowledgement Template (`template_77f5eha`)

- **Subject:** `We've received your message`
- **To Email:** `{{from_email}}`
- **From Name:** `Bernacle`
- **From Email:** EmailJS default sender address
- **Reply To:** `sales@bernacle.com`
- **CC / BCC:** Empty
- **Purpose:** Confirm receipt of the visitor's inquiry.
- **Two variables sent by `ContactForm.tsx`:**

| Variable | Source Field |
| :--- | :--- |
| `{{from_name}}` | Visitor's trimmed full name |
| `{{from_email}}` | Visitor's trimmed email address |

*(Do not use `{{name}}` or `{{email}}` in the template.)*

---

## 4. Environment Variable Setup

### Local (`.env.local` — Git-ignored)

Copy `.env.example` to `.env.local` and configure:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_9tesa4g
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_i6yeb8n
NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID=template_77f5eha
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=<your_public_key>
```

Restart `npm run dev` (or run `npm run build && npm run start`) after editing `.env.local`.

### Production Hosting (Vercel / Node host)

1. Add all four `NEXT_PUBLIC_EMAILJS_*` variables in your hosting dashboard for **Production**.
2. Trigger a **fresh build / redeploy** — Next.js embeds `NEXT_PUBLIC_*` variables at build time.

---

## 5. Testing Both Templates

Before going live (using an owner-approved test recipient address):

1. Submit a valid inquiry on `/contact` using the approved test email address.
2. Verify:
   - Internal notification (`template_i6yeb8n`) arrives at `sales@bernacle.com` with all 8 populated fields.
   - Customer acknowledgement (`template_77f5eha`) arrives at the test email address with the visitor's name in the greeting and `Reply-To: sales@bernacle.com`.
   - Form shows the exact confirmation message when both requests are accepted by EmailJS.

> Note: A successful EmailJS response confirms the provider accepted the send request — it does not guarantee final inbox placement.

---

## 6. Security & Rate-Limiting Recommendations

- **Allowed origins:** In EmailJS Dashboard → **Account** → **Security**, restrict allowed domains to `https://bernacle.com` (and `http://localhost:3000` only during local testing).
- **Rate limiting / abuse protection:** Enable EmailJS's built-in rate limits and CAPTCHA/reCAPTCHA option in the dashboard if spam appears.
- **Credentials hygiene:** Never expose EmailJS **private keys** in the browser or commit `.env.local`.
