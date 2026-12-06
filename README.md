# Munna Kumar — Data Science Portfolio

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite.

## EmailJS contact form

1. In EmailJS, connect the Gmail account that should receive messages and create an email template.
2. The project-root `.env` contains `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`. For another environment, copy `.env.example` to `.env` and enter those values.
3. Configure the template's **To Email** as the destination Gmail address. Map `from_name`, `from_email`, `subject`, and `message`; use `{{from_email}}` as **Reply-To** if you want to reply to visitors.
4. Restart the Vite development server after changing `.env`.

The form uses EmailJS's browser SDK with the public key. Vite exposes `VITE_*` values in client-side code; never put a private key or Gmail password in this file. Success is shown only when EmailJS accepts the send request.

## Production build

```powershell
npm run build
npm run preview
```

The existing profile photo and PDF resume are served from `assets/images/profile.jpg` and `resume/Resume.pdf`.
