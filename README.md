# PaperScan Hub booking site

A one-page site where clients book a similarity/AI report check for their paper.

## Setup (2 minutes)
1. Open `index.html`, `const ORDER_EMAIL` is set to orders@paperscannhub.com.
2. Submit one test order on the live site. FormSubmit emails you an activation link. Click it once.
3. From then on, every order (name, email, report type, deadline, phone, notes, and the uploaded file if there is one) lands in your inbox.

## Free hosting with GitHub Pages
Repo → Settings → Pages → Deploy from branch → pick the branch and `/ (root)`.

## Customize
- Business name: search for `PaperScan Hub`.
- Prices: the Pricing section and the `<option>`s in the form.

## Running the business: tracking value packs
With packs, you'll need to keep track of how many checks each client has left.
A simple note or spreadsheet with the email and checks remaining is enough to start with.

| Client email | Pack | Bought on | Expires (6 months) | Checks total | Checks used | Checks left |
|---|---|---|---|---|---|---|

- Each time a client uses a check, add 1 to "Checks used".
- Keep this tracker **private** (Google Sheets, Excel or your notes app). Never save client emails in this repo, because the repo is public.

## Orders app
- **paperscannhub.com/admin** is a private, installable app for tracking orders: status, payments,
  pack checks used, notes, and one-tap email or WhatsApp to the client. It's locked with a passcode.
- Bookings are saved to a Google Sheet through a small Google Apps Script backend (`apps-script/Code.gs`).
  Setup steps: `apps-script/SETUP.md`. The connection URL goes in `config.js`.
