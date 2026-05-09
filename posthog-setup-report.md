# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into the DevEvent Next.js App Router project. The following changes were made:

- **`instrumentation-client.ts`** (new): Initializes PostHog client-side using the `instrumentation-client` convention for Next.js 15.3+. Includes error tracking (`capture_exceptions: true`) and a reverse proxy `api_host`.
- **`next.config.ts`** (updated): Added reverse proxy rewrites for `/ingest/*` to route PostHog requests through the Next.js server, improving reliability and reducing tracking blocker interference.
- **`components/ExploreButton.tsx`** (updated): Added `posthog.capture("explore_events_clicked")` on button click — tracks when users show intent to browse events.
- **`components/EventCard.tsx`** (updated): Added `"use client"` directive and `posthog.capture("event_card_clicked", { title, slug, location, date })` on card click — tracks which events users navigate to, with contextual properties.
- **`.env.local`** (updated): Added `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` environment variables.

## Events

| Event name | Description | File |
|---|---|---|
| `explore_events_clicked` | User clicked the 'Explore Events' button on the homepage, indicating intent to browse available events | `components/ExploreButton.tsx` |
| `event_card_clicked` | User clicked on an event card to navigate to the event detail page | `components/EventCard.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- **Dashboard – Analytics basics**: https://us.posthog.com/project/416278/dashboard/1563203
- **Explore Events button clicks over time**: https://us.posthog.com/project/416278/insights/qyNXurkO
- **Event card clicks over time**: https://us.posthog.com/project/416278/insights/Wmc2vxnF
- **Explore → Event click conversion funnel**: https://us.posthog.com/project/416278/insights/fEitcZ8x
- **Most clicked events (by title)**: https://us.posthog.com/project/416278/insights/txDcd1RA
- **Unique users who explored events**: https://us.posthog.com/project/416278/insights/ODtgYX1p

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.
