// GTM dataLayer is the conversion bus for MCT landing events.
// Event catalog: documents/mct-landing-analytics-events.md
// Do not push names, emails, phones, organizations, or free-text form fields.
//
// Page views: analytics loads after first interaction or 12 s, so PageSpeed LCP is not blocked.
// Confirmed leads: thanks.html sets window.__smLeadConfirmed before this script runs,
// so GTM loads immediately and the sm_generate_lead event is sent without waiting.
// Consent is handled by the GTM container's consent settings.

(function () {
  function loadAnalytics() {
    if (window.__smAnalyticsLoaded) return;
    window.__smAnalyticsLoaded = true;

    // Microsoft Clarity
    (function (c, l, a, r, i, t, y) {
      c[a] =
        c[a] ||
        function () {
          (c[a].q = c[a].q || []).push(arguments);
        };
      t = l.createElement(r);
      t.async = 1;
      t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", "wmiipls6xb");

    // GTM
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js",
    });

    (function (w, d, s, l, i) {
      w[l] = w[l] || [];
      var f = d.getElementsByTagName(s)[0],
        j = d.createElement(s),
        dl = l != "dataLayer" ? "&l=" + l : "";
      j.async = true;
      j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
      f.parentNode.insertBefore(j, f);
    })(window, document, "script", "dataLayer", "GTM-T2JLQJ7R");
  }

  function schedule() {
    // Page views only: keep GTM/Clarity out of the Lighthouse/PSI lab window (TBT).
    // First interaction still loads immediately so CTA events are not lost.
    // Lead conversions never depend on this timer (see __smLeadConfirmed).
    window.setTimeout(loadAnalytics, 12000);
  }

  window.smLoadAnalytics = loadAnalytics;

  if (window.__smLeadConfirmed) {
    loadAnalytics();
    return;
  }

  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule);

  // Load earlier on first interaction so CTA tracking still works.
  ["pointerdown", "keydown", "touchstart"].forEach(function (evt) {
    window.addEventListener(evt, loadAnalytics, { once: true, passive: true });
  });
})();

// Site-wide engagement events (Stage 3D). Pushed to the dataLayer immediately;
// GTM reads queued events when it loads. Parameters never include form input.
//   cta_click                     cta_type: pilot | demo | talk_to_team | service_cta
//   phone_click / email_click     link_placement: header | hero | body | footer
//   hero_arrhythmia_alerts_click  homepage hero overlay (#alert-custom)
//   video_start / video_progress / video_complete   HTML5 videos (50% progress)
//   video_start (video_provider: embed)             Cardiac Wire interview "Watch" link
//   scroll_depth                  percent_scrolled: 25 | 50 | 75 | 90
//   form_start                    first interaction with a form that has no data-track-start
// Landing pages also keep their existing events from js/landing-lite.js
// (phone_click, demo_form_start, sm_lead_form_submit_attempt, ...). Leads are
// counted once, on thanks.html (sm_generate_lead).
(function () {
  var w = window;
  var d = document;
  function push(eventName, params) {
    w.dataLayer = w.dataLayer || [];
    var data = { event: eventName, page_path: w.location.pathname };
    for (var k in params) if (Object.prototype.hasOwnProperty.call(params, k)) data[k] = params[k];
    w.dataLayer.push(data);
  }
  function clean(text) {
    return String(text || "").replace(/\s+/g, " ").trim().slice(0, 100);
  }
  function placement(el) {
    if (el.closest("header, .site-header")) return "header";
    if (el.closest("footer, .site-footer")) return "footer";
    if (el.closest(".figma-hero, .landing-hero, .hero, .svc-hero")) return "hero";
    return "body";
  }
  var landingPage = function () {
    return !!d.querySelector("[data-landing]");
  };

  d.addEventListener(
    "click",
    function (e) {
      var el = e.target && e.target.closest ? e.target.closest("a, button") : null;
      if (!el) return;
      var href = el.getAttribute("href") || "";
      var text = clean(el.getAttribute("aria-label") || el.textContent);
      if (/^mailto:/i.test(href)) {
        push("email_click", { link_placement: placement(el) });
        return;
      }
      if (/^tel:/i.test(href)) {
        // landing-lite.js already sends phone_click on landing pages.
        if (!landingPage()) push("phone_click", { link_placement: placement(el) });
        return;
      }
      if (el.closest("#alert-custom")) {
        push("hero_arrhythmia_alerts_click", { link_text: text, link_url: el.href || "" });
        return;
      }
      if (el.hasAttribute("data-sm-cardiac-watch")) {
        push("video_start", { video_title: "Cardiac Wire interview", video_provider: "embed" });
        return;
      }
      var type = "";
      if (/no-risk|pilot/i.test(text)) type = "pilot";
      else if (/\bdemo|demonstration/i.test(text)) type = "demo";
      else if (/talk to (our|the) team/i.test(text)) type = "talk_to_team";
      else if (/#(cta-form|request-demo|request-event-demo|contact-form)\b/.test(href)) type = "service_cta";
      if (type) {
        push("cta_click", { cta_type: type, cta_text: text, link_url: el.href || "", link_placement: placement(el) });
      }
    },
    true
  );

  // HTML5 video engagement
  function trackVideo(v) {
    if (v.__smTracked) return;
    v.__smTracked = true;
    // Resolved at playback time: lazy-loaded videos only get their src when they scroll into view.
    function title() {
      var s = v.querySelector("source");
      var src = v.getAttribute("data-src") || v.getAttribute("src") ||
        (s && (s.getAttribute("data-src") || s.getAttribute("src"))) || v.currentSrc || "";
      return clean(v.getAttribute("title") || src.split("/").pop().split("?")[0] || "video");
    }
    var started = false;
    var half = false;
    v.addEventListener("play", function () {
      if (started) return;
      started = true;
      push("video_start", { video_title: title(), video_provider: "html5" });
    });
    v.addEventListener("timeupdate", function () {
      if (half || !v.duration) return;
      if (v.currentTime / v.duration >= 0.5) {
        half = true;
        push("video_progress", { video_title: title(), video_percent: 50, video_provider: "html5" });
      }
    });
    v.addEventListener("ended", function () {
      push("video_complete", { video_title: title(), video_provider: "html5" });
    });
  }

  // Scroll depth
  var marks = [25, 50, 75, 90];
  var sent = {};
  function onScroll() {
    var doc = d.documentElement;
    var max = doc.scrollHeight - w.innerHeight;
    if (max <= 0) return;
    var pct = (w.scrollY / max) * 100;
    for (var i = 0; i < marks.length; i++) {
      if (pct >= marks[i] && !sent[marks[i]]) {
        sent[marks[i]] = true;
        push("scroll_depth", { percent_scrolled: marks[i] });
      }
    }
  }

  // Form start for forms without their own start event (e.g. the contact page)
  function trackFormStart(f) {
    if (f.__smStart || f.hasAttribute("data-track-start")) return;
    f.__smStart = true;
    f.addEventListener(
      "focusin",
      function handler() {
        f.removeEventListener("focusin", handler, true);
        push("form_start", { form_name: f.getAttribute("data-form-name") || "contact_form" });
      },
      true
    );
  }

  // Hidden campaign fields on any form (same rules as js/landing-lite.js):
  // first-touch UTM / click IDs kept for the session, plus page URL and referrer.
  function fillCampaign() {
    var q;
    try {
      q = new URLSearchParams(w.location.search);
    } catch (_) {
      return;
    }
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "msclkid"].forEach(function (k) {
      var v = q.get(k) || "";
      try {
        if (v) w.sessionStorage.setItem("sm_" + k, v);
        else v = w.sessionStorage.getItem("sm_" + k) || "";
      } catch (_) {}
      Array.prototype.forEach.call(d.querySelectorAll('input[type="hidden"][name="' + k + '"]'), function (i) {
        i.value = v;
      });
    });
    Array.prototype.forEach.call(d.querySelectorAll('input[type="hidden"][name="page_url"]'), function (i) {
      i.value = w.location.href;
    });
    Array.prototype.forEach.call(d.querySelectorAll('input[type="hidden"][name="referrer"]'), function (i) {
      i.value = d.referrer || "";
    });
  }

  function init() {
    fillCampaign();
    Array.prototype.forEach.call(d.querySelectorAll("video"), trackVideo);
    Array.prototype.forEach.call(d.querySelectorAll("form.contact-form, form.landing-cta-form"), trackFormStart);
    w.addEventListener("scroll", onScroll, { passive: true });
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init);
  else init();
})();
