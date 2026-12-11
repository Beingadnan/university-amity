# Amity Online landing pages (Success Mentorix)

Next.js 16 (App Router, TypeScript). A home page with a programme finder and price list, one static page per programme at `/online-<course>` (12 programmes), `/fees` with every payment plan, `/thank-you` (where the Google Ads conversion fires), `/privacy`, `sitemap.xml`, `robots.txt`, and `/api/lead`, which validates leads and sends them to the Leads sheet. Old `/amity/<course>` links redirect permanently.

## Run it

```bash
npm install
cp .env.example .env.local   # set LEAD_DRY_RUN=1 to test without the sheet
npm run dev                  # http://localhost:3000
```

Checks: `npm run lint`, `npx tsc --noEmit`, `npm run build`.

## Where things live

- `src/content/programmes.ts` holds every programme, fee, rule and fact. Change figures only there, and update `VERIFIED_ON`.
- `DESIGN.md` and `src/app/tokens.css` hold the colours, fonts and spacing; `src/app/site.css` the layout.
- `src/components/` holds the form, fee planner, eligibility check, footer and page effects.
- `src/app/api/lead/route.ts` validates on the server, rate-limits, and forwards to the sheet.
- `docs/apps-script-lead-webhook.gs` is the receiving end in Google Apps Script.

## Phone OTP

Every form asks for a one-time code when `OTP_PROVIDER` is set:

- `OTP_PROVIDER=dev` for local testing: the code is printed in the terminal running `npm run dev`. It is refused in production.
- `OTP_PROVIDER=msg91` for live SMS through MSG91 SendOTP: set `MSG91_AUTHKEY` and `MSG91_OTP_TEMPLATE_ID` from the MSG91 dashboard.
- Always set `OTP_SIGNING_SECRET` (32+ random characters) when OTP is on.

Limits: 3 codes per number and 6 per connection every 10 minutes, 5 wrong tries per number. After a correct code the browser gets a signed cookie, valid 30 minutes, that `/api/lead` checks.

## Before launch

1. Confirm every figure in `src/content/programmes.ts` with Amity (partner portal rate card).
2. Fill `counsellor.phone` and `counsellor.whatsapp` in the same file.
3. Set `NEXT_PUBLIC_SITE_URL` to the live domain (used for canonical links, sitemap and structured data).
4. Deploy the Apps Script web app and set `LEAD_WEBHOOK_URL` and `LEAD_WEBHOOK_SECRET`.
5. Add the Google Ads tag ID and conversion label.
6. Send one real test lead and check it lands in the Leads sheet.
