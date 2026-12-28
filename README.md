# House Call Doctor International website

A responsive React + Vite website concept built using the business details supplied by the client.

## Run locally

1. Install Node.js (18+ recommended).
2. Extract this project folder.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`. Deploy that folder to Netlify, Vercel, or another static hosting provider.

## Appointment enquiry form — important setup

The form validates fields in the browser. It does **not** pretend to book an appointment. To submit enquiries, connect a secure backend endpoint:

1. Create a backend endpoint that accepts a JSON `POST`.
2. Validate and sanitize all fields on the server.
3. Protect patient/contact information; use HTTPS, restricted access, retention limits, and spam protection.
4. Route enquiries to a verified business inbox or CRM.
5. Configure `VITE_ENQUIRY_ENDPOINT` in your hosting provider's environment variables to the endpoint URL.
6. Rebuild and redeploy.

Copy `.env.example` to `.env` for local setup. Do not place secret API keys in `VITE_` variables; these are exposed in the browser.

Until the endpoint is configured, the form clearly tells visitors to call the business instead. No enquiry data is sent anywhere.

## Before publishing

- Confirm service area, address, and actual services with the business.
- Confirm that the listed 24-hour hours remain accurate.
- Obtain permission to use the business name, supplied testimonials, and all photos.
- Replace stock photography with approved business/doctor/patient imagery.
- Review privacy policy and terms with the business and qualified counsel.
- Add a verified business address before adding a map or local business schema.
- Add a verified business email if the business wants email contact.
- Confirm the website domain and configure DNS/HTTPS.
- Set up analytics only with appropriate consent and privacy disclosures.

## Accuracy and safety notes

- Service cards are enquiry categories, not claims that specific procedures are offered.
- The supplied customer review wording is preserved.
- Google rating (4.7/5) and review count (15) are displayed as supplied.
- No address, credentials, licences, email, treatment list, or service area has been invented.
- This website is not a medical triage service. Visitors are directed to local emergency services for emergencies.
