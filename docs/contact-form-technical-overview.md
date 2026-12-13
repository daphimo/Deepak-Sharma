# Free Website Audit Form: Technical Overview

## Shared component

The homepage Contact slide and standalone `/contact` route both render `src/components/contact/FreeAuditForm.tsx`. It owns the complete form UI, field definitions, options, validation, EmailJS submission, and loading, success, and error states. Its `layout` prop only adapts the field grid to the available width.

## Data contract

| Name | Control | Required | Purpose |
| --- | --- | --- | --- |
| `website_url` | URL input | Yes | Website URL |
| `email` | Email input | Yes | Work Email |
| `primary_goal` | Select | Yes | More sales, Faster website, Better mobile experience, Redesign / Migration, or Custom features |
| `platform` | Select | Yes | Shopify, Shopify Plus, Custom / Headless, WooCommerce / WordPress, Webflow / Framer, or Other |
| `message` | Compact two-row textarea | No | Optional additional context |

The URL, email, and required dropdowns use browser-native validation. Goal labels map to their original full values before EmailJS submission. The platform menu also keeps the existing `Shopify / Shopify Plus` value for both Shopify labels; all other platform values are unchanged. All five named controls are serialized through EmailJS. The optional message can be blank and is included when provided. The textarea stays a fixed height so it does not expand the slide.

## Submission flow

`src/hooks/use-contact-form.ts` uses `emailjs.sendForm(serviceId, templateId, formElement, publicKey)` and retains the existing EmailJS service ID, template ID, and public key. A ref lock prevents duplicate requests while React tracks loading and status. The disabled submit button reads **Sending Request...** while sending. On success, the form reports "Your audit request is in! I'll review your website and get back to you." and resets. On failure, it reports "Something went wrong. Please try again." and retains the values.

Submissions go from the browser to EmailJS. There is no application API endpoint or database insert. Supabase separately provides public contact details and download metadata displayed near the forms; it does not receive audit submissions.

## EmailJS template update

The dashboard's single **Content** field needs a manual update. The frontend does not edit the EmailJS dashboard. Keep the existing Content field and use:

```text
A new free website audit request has been received.

WEBSITE DETAILS

Website / Store URL: {{website_url}}
Current Platform: {{platform}}

CONTACT DETAILS

Work Email: {{email}}

AUDIT REQUIREMENTS

Primary Goal:
{{primary_goal}}

ADDITIONAL MESSAGE

{{message}}

---

Please review the website and respond with the next steps for the free audit.
```

## Dependencies

- `react` / `react-dom`: component rendering and submission state.
- `@emailjs/browser`: browser-to-EmailJS delivery.
- `lucide-react`: send and select-chevron icons.
- Tailwind CSS: responsive layout, focus states, and dark portfolio styling.
- Supabase, Framer Motion, D3, and topojson are used around the form for contact details, page animation, and globe visuals; they are not part of submission.

## Source references

- Shared complete form: [`src/components/contact/FreeAuditForm.tsx`](../src/components/contact/FreeAuditForm.tsx)
- Shared submit hook: [`src/hooks/use-contact-form.ts`](../src/hooks/use-contact-form.ts)
- Homepage Contact slide: [`src/components/home/sections/ContactSlide.tsx`](../src/components/home/sections/ContactSlide.tsx)
- Standalone Contact page: [`src/components/contact/ContactPage.tsx`](../src/components/contact/ContactPage.tsx)
- Dependency manifest: [`package.json`](../package.json)
