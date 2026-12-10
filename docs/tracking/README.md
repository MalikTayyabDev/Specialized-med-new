# Stage 3D tracking: site events and Tag Manager import

## What the site sends

The site pushes these events to the GTM `dataLayer`. None of them includes names, emails, phone numbers or message text.

| Event | When | Key parameters |
|---|---|---|
| `cta_click` | Any "No-Risk Pilot", "Demo / Demonstration", "Talk to our team" or service form-jump link is clicked | `cta_type` (pilot, demo, talk_to_team, service_cta), `cta_text`, `link_url`, `link_placement` |
| `phone_click` | A `tel:` link is clicked (header, hero, body, footer) | `link_placement` |
| `email_click` | A `mailto:` link is clicked | `link_placement` |
| `hero_arrhythmia_alerts_click` | The homepage hero overlay (`#alert-custom`) is clicked | `link_text`, `link_url` |
| `video_start` / `video_progress` / `video_complete` | Homepage videos play, reach 50%, or end. The Cardiac Wire "Watch" link sends `video_start` | `video_title`, `video_percent`, `video_provider` |
| `scroll_depth` | 25, 50, 75 and 90% of a page scrolled | `percent_scrolled` |
| `form_start` / `demo_form_start` | First interaction with a lead form | `form_name` or `landing_page` |
| `sm_lead_form_submit_attempt` | Submit clicked (an attempt, not a lead) | `form_name` |
| `demo_form_error` | Validation or form-service error | `error_type` |
| `sm_generate_lead` | **One confirmed lead**, on thanks.html only after a successful submission | `form_name` |

Every event also carries `page_path`.

Landing pages keep their older event names too (`sm_cta_click`, `mct_cta_pilot`, `demo_cta_click` and similar), so existing reports keep working.

`form_name` values:

| Form | `form_name` |
|---|---|
| Contact page | `contact_form` |
| 24–48 h Holter | `holter_24_48h_demo` |
| Holter through 7 days | `holter_over_48h_to_7d_demo` |
| 8–14 day Holter | `holter_8_14d_demo` |
| Event | `cardiac_event_monitoring_demo` |
| MCT | `mct_pilot_demo` |
| Post-TAVR | `post_tavr_demo` |
| Services hub | `cardiac_monitoring_services_inquiry` |
| Ambulatory | `ambulatory_cardiac_monitoring_pilot` |
| Cardiology practice | `cardiology_practice_inquiry` |
| Live ECG | `live_ecg_monitoring_inquiry` |
| S-Patch | `s_patch_inquiry` |

Microsoft Clarity (project `wmiipls6xb`) and GTM (`GTM-T2JLQJ7R`) load from `js/analytics.js`.

## Import into Tag Manager

1. Open GTM container `GTM-T2JLQJ7R` and go to Admin → Import Container.
2. Choose `gtm-stage3-tracking-import.json`, select your workspace, and choose **Merge → Rename conflicting tags, triggers, and variables**.
3. Open Variables → **GA4 Measurement ID** and replace `G-XXXXXXXXXX` with the site's GA4 measurement ID (GA4 Admin → Data streams).
4. Check that the container already has a Google tag (GA4 configuration) firing on all pages. If it doesn't, add one with the same measurement ID.
5. Click Preview, then on the site:
   - click a pilot, demo and phone link;
   - open the homepage hero overlay;
   - play a video and scroll.

   In Tag Assistant, **GA4 Event - Site engagement** should fire for each one.
6. Submit one clearly labelled test inquiry. **GA4 Event - generate_lead** should fire once on thanks.html. Refreshing thanks.html must not fire it again.
7. Publish the container.
8. In GA4 Admin → Events, mark `generate_lead` as a **key event**.

The import adds:

- 2 tags:
  - **GA4 Event - Site engagement**, whose event name is the dataLayer event;
  - **GA4 Event - generate_lead**.
- 2 custom-event triggers.
- 18 dataLayer variables (`DLV - …`).
- 1 constant: **GA4 Measurement ID**.

It changes no existing tag.
