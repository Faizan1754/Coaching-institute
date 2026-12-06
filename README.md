# Gyanodaya Classes – coaching institute website

React + Vite. Responsive, with a WhatsApp enquiry button and a contact form.

## Run

    npm install
    npm run dev       # local dev server
    npm run build     # production build in dist/

## Customise

- `src/data.js` holds the institute name, phone, WhatsApp number, address, batches, fees, faculty and results.
  Set `PHONE_WA` to your number with the country code (for example `919876543210`).
- `src/components/` has one file per section.
- `src/styles.css` holds all styles and colours (see the variables at the top).

## Contact form

On submit the form validates the fields, then shows a button that opens WhatsApp with the enquiry
pre-written. To save enquiries on a server instead, POST the form data to your API (or Formspree)
inside `submit()` in `src/components/Contact.jsx`.
