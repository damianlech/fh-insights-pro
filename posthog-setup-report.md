# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into FH Insights Pro. PostHog is loaded via the HTML snippet in `index.html` and tracks the full upgrade conversion funnel plus key engagement interactions.

**Files modified:**

- `index.html` — Added PostHog snippet (CDN, EU host)
- `app.jsx` — Dashboard view tracking on mount; upgrade modal open tracking with source attribution
- `upgrade.jsx` — Upgrade funnel step tracking (intro → payment → completed); modal dismissal tracking
- `sections.jsx` — Date range changes, revenue view switches, product table sort/search, demographics tab changes

| Event | Description | File |
|---|---|---|
| `dashboard_viewed` | User opens the seller dashboard — top of engagement funnel | `app.jsx` |
| `upgrade_modal_opened` | User clicks any "Odblokuj Pro" / unlock button, opening the upgrade modal | `app.jsx` |
| `upgrade_modal_step_viewed` | User advances to the payment step inside the upgrade modal | `upgrade.jsx` |
| `upgrade_completed` | User successfully completes the upgrade checkout flow — critical conversion event | `upgrade.jsx` |
| `upgrade_modal_dismissed` | User closes the upgrade modal without completing purchase | `upgrade.jsx` |
| `date_range_changed` | User changes the dashboard date range filter (7d / 30d / 90d / YTD) | `sections.jsx` |
| `product_table_sorted` | User sorts the per-product table by a column | `sections.jsx` |
| `product_searched` | User types a search query in the product table search field | `sections.jsx` |
| `revenue_view_changed` | User switches the revenue chart view between Przychód and Zamówienia | `sections.jsx` |
| `demographics_tab_changed` | User switches the demographics card tab (age / gender / city) | `sections.jsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- [Analytics basics dashboard](/dashboard/678536)
- [Upgrade Conversion Funnel](/insights/Pn4wrvVR) — 4-step funnel from dashboard view to Pro upgrade
- [Daily Dashboard Views](/insights/TqQpcSiH) — Unique users opening the dashboard per day
- [Upgrade Modal Opens by Source](/insights/5GKWpsdB) — Which locked features drive the most upgrade intent
- [Upgrade Completions Over Time](/insights/4LnLJgb4) — Daily Pro upgrade completions
- [Feature Engagement (Pro-locked)](/insights/6ZyvoaUd) — Date range, product sort, and product search activity

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.
