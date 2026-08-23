# Measurement plan

What gets tracked, why it matters, and what has to happen before any of it
produces a number.

## The two accounts

| Tool | Answers | Status |
|---|---|---|
| Google Search Console | How people find the site: the phrases they searched, impressions, clicks, and ranking position per page | **Not connected** |
| Google Analytics 4 | What people do once they arrive, and which pages produce leads | **Built, dormant** |

Neither back-fills. Both only collect from the day they are connected, so every
week they are not connected is a week of baseline that cannot be recovered.

## Ownership

Create both properties under **the client's** Google account and add the agency
as an Admin, not the reverse. The client owns their own data, access can be
handed over cleanly, and it is a straightforward thing to say out loud in a
delivery meeting.

## Switching GA4 on

1. Create a GA4 property at analytics.google.com. It issues a measurement ID
   shaped like `G-XXXXXXXXXX`.
2. Set `NEXT_PUBLIC_GA_ID` to that value in the Vercel project environment.
3. Redeploy.

No code change is required. Until that variable is set the analytics layer is
completely inert: no script is injected, no network request is made, and no
cookie is written, which is why the site can ship before the account exists.

## Events

Defined in `src/lib/analytics.ts` as a TypeScript union, so a typo is a build
error rather than a silently missing month of data.

| Event | Fires when | Why it matters |
|---|---|---|
| `form_start` | First real interaction with the enquiry form, once per session | The denominator for completion rate. Deliberately not on render: the form sits inline on most pages, so counting views would make the rate meaningless |
| `form_step` | The visitor advances a step, with the step number | Shows exactly which step leaks. A form that loses 60% at step three is a fixable revenue problem, but only if it is visible |
| `generate_lead` | Submission succeeds | The money event. This is the number in the monthly report |
| `form_error` | Submission fails, tagged validation or network | Should sit near zero. A spike means something broke |
| `calculator_use` | A slider settles on the hero estimator or either resources calculator | Proves whether the interactive pieces earn their place, and whether calculator users convert better than everyone else |
| `phone_click` | Any `tel:` link, anywhere on the site | Currently footer and thank-you page only |
| `email_click` | Any `mailto:` link | Same |

`phone_click` and `email_click` use one delegated listener rather than a wrapper
component, so links added later are counted automatically.

Slider events are debounced through `createSettleTracker`: dragging fires one
event carrying the value the visitor settled on, not one per pixel.

## The monthly report

One page, sent to the client:

- Impressions and clicks from Search Console, month over month
- Position changes on the target keywords, per page
- Leads from GA4, and which pages produced them
- Form completion rate, and the step with the largest drop-off

That page is the retainer. It is the difference between asking the client to
trust that SEO is working and showing them eleven leads with the pages that
produced them.

## Still open

- No GA4 property exists yet, so no ID to set
- Search Console is unverified
- `/thank-you` exists as the post-submission destination, so a GA4 conversion
  can also be defined on that pageview as a cross-check against `generate_lead`
