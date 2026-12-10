# Stage 3 closeout packet: keyword implementation and QA

Branch `landing-page-2`. Built and checked on the staging build; repeat the live checks after the production deploy. Sections marked **Client** need Search Console, GA4 or Tag Manager access.

## 1. Live URL list

| Page | URL | Canonical | In sitemap | Target keyword |
|---|---|---|---|---|
| 24–48 Hour Holter Monitoring | https://www.specialized-med.com/holter-monitoring-services.html | self | yes | holter monitor test |
| Long-Term Holter Monitoring Through 7 Days | https://www.specialized-med.com/long-term-holter-monitoring.html | self | yes | long-term holter monitoring |
| 8–14 Day Extended Holter Monitoring | https://www.specialized-med.com/extended-holter-monitoring-8-14-days.html | self | yes | extended holter monitor |
| Ambulatory Cardiac Monitoring Services for Practices | https://www.specialized-med.com/cardiac-monitoring-services.html | self | yes | ambulatory cardiac monitoring services |
| Mobile Cardiac Telemetry (MCT) for Cardiology Practices | https://www.specialized-med.com/mobile-cardiac-telemetry-mct.html | self | yes | mobile cardiac telemetry |
| Cardiac Event Monitoring for Physician Practices | https://www.specialized-med.com/cardiac-event-monitoring.html | self | yes | cardiac event monitoring |
| Ambulatory Cardiac Monitoring | https://www.specialized-med.com/ambulatory-cardiac-monitoring.html | self | yes | ambulatory cardiac monitoring |
| S-Patch Wearable ECG Monitor | https://www.specialized-med.com/s-patch-cardiac-monitoring-system.html | self | yes | heart monitor patch |
| Live ECG Monitoring During Connected Studies | https://www.specialized-med.com/live-ecg-monitoring.html | self | yes | remote ecg monitoring |
| Post-TAVR Cardiac Monitoring for Structural Heart Teams | https://www.specialized-med.com/post-tavr-cardiac-monitoring.html | self | yes | post-tavr cardiac monitoring |
| Cardiac Monitoring for Cardiology Practices | https://www.specialized-med.com/cardiology-practice-cardiac-monitoring.html | self | yes | cardiac monitoring for cardiology practices |

All 19 sitemap URLs return 200 on the production-style test server, with one self-canonical and one H1 each. The production build sets `index, follow` (staging stays `noindex`).

## 2. Title, description and H1

| Page | Title tag | Meta description | H1 |
|---|---|---|---|
| holter-monitoring-services.html | 24–48 Hour Holter Monitor Test | Specialized Medical | Learn how a 24–48-hour Holter monitor test records ECG, what patients can expect during wear, and what your practice receives in the final report. | 24–48 Hour Holter Monitoring |
| long-term-holter-monitoring.html | Long-Term Holter Monitoring Through 7 Days | Specialized Medical | Long-term Holter monitoring for more than 48 hours through 7 days. Record continuous ECG and get clinical findings in a final report. | Long-Term Holter Monitoring Through 7 Days |
| extended-holter-monitoring-8-14-days.html | 8–14 Day Extended Holter Monitoring | Specialized Medical | An extended Holter monitor records continuous ECG for 8 to 14 days as prescribed. Clinicians review rhythm and symptom timing in the final report. | 8–14 Day Extended Holter Monitoring |
| cardiac-monitoring-services.html | Ambulatory Cardiac Monitoring Services | Specialized Medical | Compare ambulatory cardiac monitoring services for practices, including Holter, extended Holter, Event, and MCT. Review wear times and reporting. | Ambulatory Cardiac Monitoring Services for Practices |
| mobile-cardiac-telemetry-mct.html | Mobile Cardiac Telemetry (MCT) for Practices | Specialized Medical | Mobile cardiac telemetry (MCT) for cardiology practices. Up to 30 days of monitoring with live ECG when connected and physician-directed notifications. | Mobile Cardiac Telemetry (MCT) for Cardiology Practices |
| cardiac-event-monitoring.html | Cardiac Event Monitoring (1-30 Days) | Specialized Medical | Learn how a heart event monitor records ECG around symptoms, compare event monitoring with Holter monitoring, and see what your practice receives. | Cardiac Event Monitoring for Physician Practices |
| ambulatory-cardiac-monitoring.html | Ambulatory Cardiac Monitoring | Specialized Medical | Learn what ambulatory ECG monitoring records, what an ambulatory heart monitor does, and how clinicians choose among Holter, Event Monitoring, and MCT. | Ambulatory Cardiac Monitoring |
| s-patch-cardiac-monitoring-system.html | S-Patch Wearable ECG Monitor | Specialized Medical | Explore the S-Patch heart monitor patch system for prescribed ECG studies. See how the wearable fits and how the assigned phone sends data. | S-Patch Wearable ECG Monitor |
| live-ecg-monitoring.html | Remote ECG Monitoring and Live Transmission | Specialized Medical | See how remote ECG monitoring sends data from a wearable through a connected phone, and when clinical findings reach the ordering clinician. | Live ECG Monitoring During Connected Studies |
| post-tavr-cardiac-monitoring.html | Post-TAVR Cardiac Monitoring | MCT for Structural Heart Teams | Post-TAVR cardiac monitoring for structural heart teams, with outpatient MCT, 24/7 attended monitoring, and physician-directed alerts. | Post-TAVR Cardiac Monitoring for Structural Heart Teams |
| cardiology-practice-cardiac-monitoring.html | Cardiac Monitoring for Cardiology Practices | Specialized Medical | Set up cardiac monitoring for your cardiology practice with staff training, patient enrollment, connected-study support, and physician-ready reports. | Cardiac Monitoring for Cardiology Practices |

og:title / twitter:title match the title tag; og:description / twitter:description and MedicalWebPage.description match the meta description on all 11 pages.

## 3. Keyword map and placement check

| Page | Primary keyword | Primary phrase found in | Secondary phrases found on page |
|---|---|---|---|
| holter-monitoring-services.html | holter monitor test | title, description, body | 4/4: holter monitor, holter ecg monitoring, holter monitor for pvcs, holter heart monitor |
| long-term-holter-monitoring.html | long-term holter monitoring | title, description, H1, opening, body | 4/5: 7-day holter monitor, continuous heart monitor, long-term heart monitor, continuous heart rate monitor |
| extended-holter-monitoring-8-14-days.html | extended holter monitor | title, description, H1, opening, body | 4/4: extended-wear holter monitor, 14-day holter monitor, extended holter monitoring, 8–14 day |
| cardiac-monitoring-services.html | ambulatory cardiac monitoring services | title, description, H1, opening, body | 2/2: ambulatory ecg monitoring services, cardiac monitoring solutions |
| mobile-cardiac-telemetry-mct.html | mobile cardiac telemetry | title, description, H1, opening, body | 7/7: mobile cardiac telemetry devices, mobile cardiac telemetry companies, mobile cardiac telemetry monitor, mobile cardiac outpatient telemetry, what is mobile cardiac telemetry, telemetry monitor, mct monitor |
| cardiac-event-monitoring.html | cardiac event monitoring | title, H1, opening, body | 4/4: heart event monitor, event monitor vs. holter monitor, event monitor for the heart, cardiac event monitor |
| ambulatory-cardiac-monitoring.html | ambulatory cardiac monitoring | title, H1, opening, body | 4/4: ambulatory ecg, ambulatory ecg monitoring, ambulatory heart monitor, ambulatory cardiac monitoring options |
| s-patch-cardiac-monitoring-system.html | heart monitor patch | description, opening, body | 3/3: wearable ecg monitor, ecg patch, portable heart monitor patch |
| live-ecg-monitoring.html | remote ecg monitoring | title, description, opening, body | 2/2: wireless ecg monitoring, real-time ecg monitoring |
| post-tavr-cardiac-monitoring.html | post-tavr cardiac monitoring | title, description, H1, opening, body | 5/5: heart block after tavr, complete heart block after tavr, post-tavr telemetry, post-tavr mct, post-tavr heart monitoring |
| cardiology-practice-cardiac-monitoring.html | cardiac monitoring for cardiology practices | title, H1, body | 2/2: ambulatory cardiac monitoring companies, cardiac monitoring companies |

Search volumes and difficulty are the client's December 9 estimates in the Stage 3 document.

## 4. AEO content inventory (direct-answer opening and question headings)

**24–48 Hour Holter Monitoring**  
Opening: A Holter heart monitor is a wearable ECG device that continuously records the heart’s electrical activity during the prescribed 24–48-hour study. During connected Holter ECG monitoring, Specialized Medical uses LIVE TEST STATUS VISIBILITY to check battery status, electrode contact, connectivity, and whether ECG data is being received. Our team can help resolve technical issues during wear. The ordering clinician receives the findings in the final report after the study and analysis are complete.  
Question headings: What Happens During a Holter Monitor Test?

**Long-Term Holter Monitoring Through 7 Days**  
Opening: Specialized Medical provides long-term Holter monitoring for more than 48 hours through 7 days, as prescribed. The wearable acts as a continuous heart monitor, recording an ECG while the patient goes about daily activities. On connected studies, our team can check test status and help resolve technical issues during wear. The ordering clinician receives the clinical findings in a final report.  
Question headings: —

**8–14 Day Extended Holter Monitoring**  
Opening: An extended Holter monitor records the heart’s electrical activity continuously during a prescribed 8 to 14 days of wear. This gives the clinician a longer recording window to review symptoms or rhythm changes that may occur days apart. Specialized Medical can check test status on connected studies and provides clinical findings in a final report.  
Question headings: —

**Ambulatory Cardiac Monitoring Services for Practices**  
Opening: Specialized Medical provides ambulatory cardiac monitoring services for physician practices and health systems. Compare Holter, extended Holter, Cardiac Event Monitoring, and Mobile Cardiac Telemetry (MCT) by wear period, live test-status visibility, and when your practice receives clinical findings.  
Question headings: What Do Ambulatory ECG Monitoring Services Provide?; Planning a post-TAVR monitoring workflow?

**Mobile Cardiac Telemetry (MCT) for Cardiology Practices**  
Opening: Specialized Medical provides mobile cardiac telemetry (MCT) for U.S. cardiology practices. A wearable monitor records the patient’s ECG during a prescribed study of up to 30 days. When connected, the monitor transmits ECG data to an attended monitoring center.  
Question headings: What Is Mobile Cardiac Telemetry?

**Cardiac Event Monitoring for Physician Practices**  
Opening: A cardiac event monitor is a portable ECG device that records heart rhythm around a logged symptom or a selected event detected automatically, depending on the configuration. Specialized Medical provides cardiac event monitoring for up to 30 days, as prescribed. Patients can log symptoms on the assigned phone during a connected study so the care team can compare those times with available ECG data. [1] [2]  
Question headings: When May a Physician Choose Event Monitoring?

**Ambulatory Cardiac Monitoring**  
Opening: Ambulatory cardiac monitoring records the heart’s electrical activity while a patient goes about daily life outside the clinic or hospital. Clinicians use ambulatory ECG monitoring to assess rate and rhythm over a prescribed wear period and compare the ECG with symptoms the patient logs.  
Question headings: —

**S-Patch Wearable ECG Monitor**  
Opening: The S-Patch is a heart monitor patch system used for prescribed Holter, extended Holter, Cardiac Event Monitoring, and Mobile Cardiac Telemetry studies. Two small chest-worn components connect through a thin lead. On connected studies, the assigned phone relays ECG data when cellular service is available.  
Question headings: What Is a Wearable ECG Patch?

**Live ECG Monitoring During Connected Studies**  
Opening: Remote ECG monitoring sends ECG data from a wearable during a prescribed study when the connection is available. Specialized Medical uses the assigned phone to relay available data and check test status on supported studies. Qualifying Event and MCT findings can be communicated during wear under the physician’s protocol. Holter findings are delivered in the final report.  
Question headings: What Is Remote ECG Monitoring?

**Post-TAVR Cardiac Monitoring for Structural Heart Teams**  
Opening: Specialized Medical provides post-TAVR cardiac monitoring for selected patients after transcatheter aortic valve replacement (TAVR). After discharge, a wearable monitor uses mobile cardiac telemetry (MCT) to send ECG data to an attended monitoring center when connected.  
Question headings: Which Post-TAVR Patients May Warrant Outpatient Monitoring?

**Cardiac Monitoring for Cardiology Practices**  
Opening: Specialized Medical helps cardiology practices set up and run an ambulatory cardiac monitoring program. We provide monitors and routine study supplies, train staff, support patients during connected studies, and deliver ECG reports for clinician review. Your ordering clinicians choose the tests and applicable notification criteria.  
Question headings: —

## 5. FAQ inventory

**holter-monitoring-services.html** (9 questions, FAQPage markup: yes)
- Is a 48-hour Holter a short or extended Holter?
- When is a 24–48-hour Holter commonly considered?
- What if symptoms do not happen during the study?
- Can I wear a Holter without carrying the assigned phone?
- When will my clinician get the findings?
- What should I do if an electrode comes loose?
- What does LIVE TEST STATUS VISIBILITY mean during a Holter study?
- What is cardiac Holter monitoring?
- Why might a clinician use a Holter monitor for PVCs?

**long-term-holter-monitoring.html** (7 questions, FAQPage markup: yes)
- How long does a 7-day Holter monitor record?
- What does a Holter record besides heart rate?
- Is seven-day Holter monitoring the same as mobile cardiac telemetry?
- How do I log a symptom during a connected study?
- Is a recording-only option available?
- Can I shower or change the electrodes during the study?
- What can the support team see during a connected Holter study?

**extended-holter-monitoring-8-14-days.html** (7 questions, FAQPage markup: yes)
- What does an extended Holter monitor record over 8 to 14 days?
- Can an extended-wear Holter monitor be worn for 14 days?
- When are results available from a 14-day Holter monitor?
- What if the assigned phone loses its connection?
- What does rhythm burden mean in an extended Holter report?
- Can the study continue beyond 14 days?
- What does LIVE TEST STATUS VISIBILITY mean during a Holter study?

**cardiac-monitoring-services.html** (10 questions, FAQPage markup: yes)
- Which ambulatory cardiac monitoring services can my practice order?
- How should my practice compare ambulatory ECG monitoring services?
- What does LIVE test-status visibility mean?
- Are all Specialized Medical monitoring options LIVE STREAMING?
- When are Holter findings presented to the ordering physician?
- When are qualifying Event and MCT findings communicated?
- What happens if a live study loses an electrode or connection?
- Which cellular networks support the assigned monitoring phone?
- Can Specialized Medical support post-TAVR monitoring?
- Does cardiac monitoring replace the treating physician's judgment?

**mobile-cardiac-telemetry-mct.html** (13 questions, FAQPage markup: yes)
- What is mobile cardiac telemetry (MCT)?
- How long can a patient wear an MCT monitor?
- What is the difference between MCT and Holter monitoring?
- What is the difference between MCT and Cardiac Event Monitoring?
- How do alerts and notifications work during an MCT study?
- What does the practice receive from Specialized Medical?
- Can MCT detect arrhythmias when the patient has no symptoms?
- What CPT codes are commonly used for MCT?
- Does MCT replace inpatient telemetry or emergency care?
- Can MCT be used after TAVR?
- Does the system work in rural areas?
- How can a practice evaluate Specialized Medical’s MCT service?
- How does MCT monitoring differ from hospital telemetry monitoring?

**cardiac-event-monitoring.html** (12 questions, FAQPage markup: yes)
- What does a heart event monitor record?
- How long is Event Monitoring prescribed?
- When might Event Monitoring help more than a short Holter?
- Is Event Monitoring the same as MCT?
- Does the patient need to press a symptom button?
- Can events be captured without symptoms?
- Does the patient need a personal smartphone?
- What happens if the monitor or phone loses connection?
- Will the practice receive a notification for every event?
- What appears in the final report?
- Does the practice have to purchase monitoring equipment?
- What should the patient do during urgent symptoms?

**ambulatory-cardiac-monitoring.html** (10 questions, FAQPage markup: yes)
- What is ambulatory cardiac monitoring?
- How long is an ambulatory ECG study?
- What is the difference between Holter, Event Monitoring and MCT?
- Does Specialized Medical contact patients when a technical issue occurs?
- What does an ambulatory heart monitor record?
- Do practices need to purchase monitors?
- How do patients record symptoms?
- Does the practice receive live test-status visibility?
- What does the final report include?
- Can a practice evaluate the program before committing?

**s-patch-cardiac-monitoring-system.html** (10 questions, FAQPage markup: yes)
- What is the S-Patch heart monitor patch?
- Which cardiac monitoring studies can use S-Patch?
- How much does the S-Patch monitor weigh?
- How long does the S-Patch battery last?
- Is the S-Patch water-resistant?
- Does the S-Patch send ECG data while I wear it?
- What does the assigned phone do during a connected ECG patch study?
- What happens if an electrode, battery or connection issue occurs?
- Do physician practices need to purchase S-Patch equipment?
- How can a practice evaluate the S-Patch system?

**live-ecg-monitoring.html** (10 questions, FAQPage markup: yes)
- What is live ECG monitoring during an ambulatory study?
- How does real-time ECG monitoring relate to mobile cardiac telemetry?
- Is someone manually watching every heartbeat at all times?
- What operational information can Specialized Medical see during a supported live study?
- What happens to wireless ECG transmission if cellular coverage drops?
- Does the assigned phone need to remain near the patient?
- When are Holter findings presented?
- When are Event and MCT findings presented?
- Is live ECG monitoring an emergency-response service?
- Can live ECG monitoring be used after hospital discharge?

**post-tavr-cardiac-monitoring.html** (7 questions, FAQPage markup: yes)
- Who may be considered for outpatient monitoring after TAVR?
- What is post-TAVR heart monitoring?
- How long does outpatient heart monitoring last after TAVR?
- Can post-TAVR MCT record signs of heart block?
- How are clinical findings communicated to the treating team?
- What happens if the monitor disconnects or cellular coverage is unavailable?
- How is MCT different from Holter monitoring after TAVR?

**cardiology-practice-cardiac-monitoring.html** (10 questions, FAQPage markup: yes)
- What does cardiac monitoring for cardiology practices include?
- Which cardiac monitoring studies can the program support?
- Can patients be pre-enrolled before their appointments?
- How are cardiology practice staff trained?
- What happens after the patient leaves the office?
- Can one cardiac monitoring program support multiple cardiology offices?
- Can physicians review and sign reports electronically?
- Does Specialized Medical integrate with every EMR?
- Does Specialized Medical guarantee reimbursement?
- How can a cardiology practice evaluate the program?

Every FAQPage answer matches the visible answer text (automated check across all pages).

## 6. Schema

| Page | Types |
|---|---|
| holter-monitoring-services.html | BreadcrumbList, FAQPage, MedicalWebPage, Organization, Service, WebSite |
| long-term-holter-monitoring.html | BreadcrumbList, FAQPage, MedicalWebPage, Organization, Service, WebSite |
| extended-holter-monitoring-8-14-days.html | BreadcrumbList, FAQPage, MedicalWebPage, Organization, Service, WebSite |
| cardiac-monitoring-services.html | BreadcrumbList, FAQPage, ImageObject, MedicalWebPage, Organization, Service |
| mobile-cardiac-telemetry-mct.html | BreadcrumbList, FAQPage, MedicalWebPage, Organization, Service, WebSite |
| cardiac-event-monitoring.html | BreadcrumbList, FAQPage, ImageObject, MedicalWebPage, Organization, Person, Service, WebSite |
| ambulatory-cardiac-monitoring.html | BreadcrumbList, FAQPage, ImageObject, MedicalWebPage, Organization, Service |
| s-patch-cardiac-monitoring-system.html | BreadcrumbList, FAQPage, ImageObject, MedicalDevice, MedicalWebPage, Organization, Service, WebSite |
| live-ecg-monitoring.html | BreadcrumbList, FAQPage, ImageObject, MedicalWebPage, Organization, Service |
| post-tavr-cardiac-monitoring.html | BreadcrumbList, FAQPage, MedicalWebPage, Organization, Service, WebSite |
| cardiology-practice-cardiac-monitoring.html | BreadcrumbList, FAQPage, ImageObject, MedicalWebPage, Organization, Service |

All JSON-LD blocks parse; Organization identity (Specialized Medical, LLC, address, phone, email) is the same on every page. **Client:** run validator.schema.org / Rich Results Test on the live URLs and save the results.

## 7. Internal link map (links from each page's main content)

- **holter-monitoring-services.html** → cardiac-event-monitoring.html, cardiac-monitoring-services.html, cardiology-practice-cardiac-monitoring.html, contact.html, extended-holter-monitoring-8-14-days.html, long-term-holter-monitoring.html, mobile-cardiac-telemetry-mct.html, privacy.html, s-patch-cardiac-monitoring-system.html, services/equipment.html
- **long-term-holter-monitoring.html** → cardiac-event-monitoring.html, cardiac-monitoring-services.html, cardiology-practice-cardiac-monitoring.html, contact.html, extended-holter-monitoring-8-14-days.html, holter-monitoring-services.html, mobile-cardiac-telemetry-mct.html, privacy.html, s-patch-cardiac-monitoring-system.html, services/equipment.html
- **extended-holter-monitoring-8-14-days.html** → cardiac-event-monitoring.html, cardiac-monitoring-services.html, cardiology-practice-cardiac-monitoring.html, contact.html, holter-monitoring-services.html, long-term-holter-monitoring.html, mobile-cardiac-telemetry-mct.html, privacy.html, s-patch-cardiac-monitoring-system.html, services/equipment.html
- **cardiac-monitoring-services.html** → ambulatory-cardiac-monitoring.html, cardiac-event-monitoring.html, extended-holter-monitoring-8-14-days.html, holter-monitoring-services.html, live-ecg-monitoring.html, long-term-holter-monitoring.html, mobile-cardiac-telemetry-mct.html, post-tavr-cardiac-monitoring.html, privacy.html, s-patch-cardiac-monitoring-system.html
- **mobile-cardiac-telemetry-mct.html** → contact.html, faq.html, live-ecg-monitoring.html, post-tavr-cardiac-monitoring.html, privacy.html, s-patch-cardiac-monitoring-system.html, services.html, services/equipment.html
- **cardiac-event-monitoring.html** → cardiac-monitoring-services.html, cardiology-practice-cardiac-monitoring.html, contact.html, extended-holter-monitoring-8-14-days.html, holter-monitoring-services.html, long-term-holter-monitoring.html, mobile-cardiac-telemetry-mct.html, privacy.html, s-patch-cardiac-monitoring-system.html, services/equipment.html
- **ambulatory-cardiac-monitoring.html** → about.html, cardiac-event-monitoring.html, cardiac-monitoring-services.html, extended-holter-monitoring-8-14-days.html, holter-monitoring-services.html, live-ecg-monitoring.html, long-term-holter-monitoring.html, mobile-cardiac-telemetry-mct.html, s-patch-cardiac-monitoring-system.html, services.html
- **s-patch-cardiac-monitoring-system.html** → about.html, cardiac-event-monitoring.html, cardiac-monitoring-services.html, cardiology-practice-cardiac-monitoring.html, clinical-stories.html, contact.html, extended-holter-monitoring-8-14-days.html, faq.html, holter-monitoring-services.html, live-ecg-monitoring.html, long-term-holter-monitoring.html, mobile-cardiac-telemetry-mct.html, privacy.html, services.html, services/equipment.html
- **live-ecg-monitoring.html** → cardiac-event-monitoring.html, cardiac-monitoring-services.html, extended-holter-monitoring-8-14-days.html, holter-monitoring-services.html, long-term-holter-monitoring.html, mobile-cardiac-telemetry-mct.html, post-tavr-cardiac-monitoring.html, privacy.html, s-patch-cardiac-monitoring-system.html
- **post-tavr-cardiac-monitoring.html** → contact.html, faq.html, live-ecg-monitoring.html, mobile-cardiac-telemetry-mct.html, privacy.html, s-patch-cardiac-monitoring-system.html, services.html, services/equipment.html
- **cardiology-practice-cardiac-monitoring.html** → ambulatory-cardiac-monitoring.html, cardiac-event-monitoring.html, cardiac-monitoring-services.html, extended-holter-monitoring-8-14-days.html, holter-monitoring-services.html, live-ecg-monitoring.html, long-term-holter-monitoring.html, mobile-cardiac-telemetry-mct.html, privacy.html, s-patch-cardiac-monitoring-system.html

Footer on every page: Cardiac Monitoring Services, Mobile Cardiac Telemetry, Holter Monitoring, Long-Term Holter Monitoring, Event Monitoring, S-Patch, Contact.

## 8. Technical QA summary (3E)

| Check | Result |
|---|---|
| Self-referencing canonical on every new page | Pass: all 11 pages, `https://www.specialized-med.com/<page>.html` |
| Internal links point to canonical URLs | Pass: crawl of 19 pages, 1,133 references, 0 broken |
| All landing pages in sitemap.xml | Pass: 19 URLs, `lastmod` set to the real edit dates |
| robots.txt | Allows all public pages and assets (including GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Googlebot, Bingbot); blocks only /cgi-bin/, /admin/, /login/, /tmp/; lists the sitemap |
| Duplicate equipment URL | `/services/equipment/` and `/services/equipment` → 301 to `/services/equipment.html` (Tomcat filter, one hop) |
| Legacy .jsp URLs | `/index.jsp` and the old `.jsp` pages 301 to their `.html` pages; treat as inactive unless Search Console shows clicks, impressions or links |
| Sitemap submitted in Search Console / Bing | **Client** |

## 9. Mobile, accessibility and performance (3F)

Layout check of 18 pages at 360, 390, 768 and 1366 px: no horizontal scrolling, no off-screen or clipped
content, every form field labelled, mobile menu opens, FAQ accordions open, keyboard focus visible, CTAs reach
the form section, hero images load, no JavaScript errors.

Lighthouse (mobile, production-style local server, before deploy):

| Page | Performance | Accessibility | Best practices | LCP | CLS |
|---|---|---|---|---|---|
| Homepage | 92 | 100 | 96 | 3.3 s | 0 |
| Services | 86 (was 75) | 100 (was 92) | 96 | 4.1 s (was 7.9 s) | 0 |
| Mobile Cardiac Telemetry | 99 | 100 | 96 | 1.8 s | 0 |
| 24–48 Hour Holter | 100 | 100 | 96 | 1.6 s | 0 |
| Cardiac Monitoring Services | 99 | 100 | 96 | 2.0 s | 0 |

Best practices 96 = the chat widget (Tawk.to) cannot load in the offline test. **Client:** run PageSpeed
Insights on the live URLs after deploy and save the reports.

Performance changes made:
- 15 large JPEG/WebP images recompressed (22.7 MB → 3.1 MB), metadata removed, nothing over 2,000 px.
- Services and About hero backgrounds converted from PNG to WebP (666 KB → 43 KB, 463 KB → 132 KB).
- Production build minifies CSS/JS and serves Brotli/gzip (see docs/10-production-release.md).

Accessibility changes made: hero overlay has an aria-label, a visible focus ring and a full-size click
target; services text contrast raised; report slider dots have 24 px touch targets and are no longer inside
`aria-hidden`; homepage step badges and MCT captions meet contrast; `role="listitem"` removed from `<article>`
elements; links inside dark CTA panels are underlined.

Image alt text: 254 images checked, every `<img>` has an alt attribute (decorative icons use `alt=""`).

## 10. Tracking (3D)

Site events (CTA, phone, email, hero overlay, video, scroll, form start) and the single lead event
`sm_generate_lead` are documented in `docs/tracking/README.md`. Tested in a browser: each event fires with no
personal data. Lead test on all 12 forms: required fields block empty submissions, one success = one lead with
the right `form_name`, campaign fields (UTM, page URL) are sent, a refresh or direct visit to thanks.html adds
no lead, a failed submission adds none.

**Client:** import `docs/tracking/gtm-stage3-tracking-import.json` into GTM, set the GA4 measurement ID,
preview, publish, mark `generate_lead` as a key event, and save DebugView proof. Confirm Clarity
(`wmiipls6xb`) shows sessions.

## 11. Open items and owners

| Item | Owner |
|---|---|
| Export the 28-day Search Console baseline per page **before** the production deploy | Client / SEO lead |
| Approve each keyword brief (record approver and date in stage3-tracker.csv) | Specialized Medical |
| Deploy the production build; then URL Inspection, request indexing, sitemap resubmission | Client / host |
| GA4 + GTM import, DebugView proof, one real test inquiry per form to the inbox | Client |
| Post-TAVR proof image (3A): supply the de-identified ECG image and approve the caption, then the module is added | Client / clinical reviewer |
| Clinical reviewer name, credentials and review date on the five clinical pages | Clinical reviewer |
| PageSpeed Insights and schema validation on the live URLs | Client / SEO lead |
| Day-28 comparison: clicks, impressions, CTR, position, AI impressions, qualified leads | SEO lead |

## 12. Notes on the briefs

- S-Patch title is now "S-Patch Wearable ECG Monitor | Specialized Medical" per the Stage 3 brief (it replaces
  the earlier approved "S-Patch Cardiac Monitoring System" title).
- The homepage was kept as the read-only baseline (no title, H1 or keyword changes); only the shared footer
  links and the hero overlay's accessibility were updated.
- VideoObject schema was not added: the videos have no published upload dates, which the markup requires.
